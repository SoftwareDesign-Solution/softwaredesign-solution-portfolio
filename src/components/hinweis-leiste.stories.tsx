/**
 * @file hinweis-leiste.stories.tsx
 * @description Stories für die Hinweisleiste über dem Header: vollständig, nur Titel, mobil,
 * Dark Mode, ohne Hinweis und das Schließen per ×. `getHinweis` ist in Storybook gemockt
 * (src/lib/__mocks__/hinweis.ts), jede Story setzt ihren Hinweis selbst.
 * @module components/hinweis-leiste.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, mocked } from "storybook/test";

import { getHinweis } from "@/lib/hinweis";

import { HINWEIS_NUR_TITEL, HINWEIS_TERMINE } from "../../.storybook/fixtures/hinweise";
import preview from "../../.storybook/preview";
import HinweisLeiste from "./hinweis-leiste";
import { HINWEIS_AUS_KLASSE, HINWEIS_STORAGE_KEY } from "./hinweis-leiste-konstanten";

/** Entfernt den gemerkten Hinweis und die Ausblende-Klasse, damit jede Story mit sichtbarer Leiste startet. */
function zuruecksetzen() {
  try {
    localStorage.removeItem(HINWEIS_STORAGE_KEY);
  } catch {
    // localStorage nicht verfügbar – nichts zurückzusetzen
  }
  document.documentElement.classList.remove(HINWEIS_AUS_KLASSE);
}

const meta = preview.meta({
  component: HinweisLeiste,
  parameters: {
    layout: "fullscreen",
    // Eigenes iframe je Story: Auf der Doku-Seite teilen sich sonst alle Stories ein <html> –
    // die Play-Funktion von „Schließen“ würde mit "hinweis-aus" alle Leisten ausblenden, und
    // die Stories würden sich den gemockten getHinweis gegenseitig überschreiben.
    docs: { story: { inline: false, iframeHeight: "80px" } },
  },
  // Vor jeder Story: Standard-Hinweis setzen und zurücksetzen; die zurückgegebene Funktion räumt danach auf
  beforeEach() {
    mocked(getHinweis).mockReturnValue(HINWEIS_TERMINE);
    zuruecksetzen();
    return zuruecksetzen;
  },
});

/**
 * @summary Dunkle Leiste über dem Header mit Titel, Zusatztext (ab Tablet) und Link
 * „Termine ansehen“; rechts das × zum Schließen.
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Hinweis" })).toBeVisible();
    await expect(canvas.getByText(/React, Vue\.js, Next\.js, Nuxt und mehr\./)).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Termine ansehen →" })).toHaveAttribute("href", "/#workshops");
  },
});

/** @summary Nur der Titel, ohne Zusatztext und Link (nur `HINWEIS_TITEL` gesetzt). */
export const NurTitel = meta.story({
  name: "Nur Titel",
  beforeEach() {
    mocked(getHinweis).mockReturnValue(HINWEIS_NUR_TITEL);
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link")).toBeNull();
    await expect(canvas.getByRole("button", { name: "Hinweis schließen" })).toBeVisible();
  },
});

/** @summary Mobil (unter 768 px): Der Zusatztext ist ausgeblendet, Titel, Link und × bleiben erreichbar. */
export const Mobil = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/React, Vue\.js, Next\.js, Nuxt und mehr\./)).not.toBeVisible();
    await expect(canvas.getByRole("link", { name: "Termine ansehen →" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Hinweis schließen" })).toBeVisible();
  },
});

/** @summary Dark Mode (wie über den Theme-Umschalter): Rahmen in der Border-Farbe statt in Primär-950. */
export const DarkMode = meta.story({
  name: "Dark Mode",
  globals: { theme: "dark" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Hinweis" })).toBeVisible();
  },
});

/**
 * @summary Schließen per ×: Der Titel wird in localStorage gespeichert, `<html>` bekommt die
 * Klasse „hinweis-aus“ und die Leiste verschwindet. Ein Hinweis mit neuem Titel erscheint wieder.
 */
export const Schliessen = meta.story({
  name: "Schließen",
  play: async ({ canvas, userEvent }) => {
    const leiste = canvas.getByRole("region", { name: "Hinweis" });
    await expect(leiste).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Hinweis schließen" }));

    await expect(localStorage.getItem(HINWEIS_STORAGE_KEY)).toBe(HINWEIS_TERMINE.titel);
    await expect(document.documentElement).toHaveClass(HINWEIS_AUS_KLASSE);
    await expect(leiste).not.toBeVisible();
  },
});

/** @summary Kein Hinweis gesetzt (ohne `HINWEIS_TITEL`): Die Leiste rendert nichts. */
export const OhneHinweis = meta.story({
  name: "Ohne Hinweis",
  beforeEach() {
    mocked(getHinweis).mockReturnValue(null);
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("region", { name: "Hinweis" })).toBeNull();
  },
});
