/**
 * @file modal.stories.tsx
 * @description Stories für das Basis-Modal: Größen, Ausrichtung, ohne Kopfzeile und
 * mobile Vollbild-Ansicht sowie das Schließen per Button und Escape-Taste.
 * @module components/modals/modal.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn, within } from "storybook/test";

import preview from "../../../.storybook/preview";
import Modal from "./modal";

const meta = preview.meta({
  component: Modal,
  args: {
    open: true,
    onClose: fn(),
    title: "Workshop buchen",
    children: (
      <p className="text-[15px] leading-[1.6] text-foreground">
        Hier steht der Inhalt des Modals, z. B. das Buchungsformular mit Terminauswahl,
        Teilnehmerzahl und Rechnungsadresse.
      </p>
    ),
  },
  parameters: {
    layout: "fullscreen",
    // Das Modal rendert per Portal über die ganze Seite – in der Doku deshalb je Story ein eigenes iframe
    docs: { story: { inline: false, iframeHeight: "420px" } },
  },
});

/**
 * @summary Standard für Formular-Modals (Buchung, Angebotsanfrage): Titel-Balken mit
 * Schließen-Button, breite Variante oben ausgerichtet.
 */
export const Default = meta.story({
  play: async ({ args, canvasElement, userEvent }) => {
    // Portal in document.body: außerhalb des Story-Canvas suchen
    const body = within(canvasElement.ownerDocument.body);
    await expect(body.getByRole("dialog")).toHaveTextContent("Workshop buchen");
    await userEvent.click(body.getByRole("button", { name: "Schließen" }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
});

/** @summary Kleine Variante für kurze Inhalte, z. B. die Anmeldung zur Termin-Benachrichtigung. */
export const Small = meta.story({
  args: { size: "sm", maxWidth: "max-w-[520px]", title: "Bei neuen Terminen benachrichtigen", align: "center" },
});

/**
 * @summary Ohne Kopfzeile (`showHeader={false}`): Der Inhalt bringt sein eigenes Schließen mit,
 * wie beim Erfolgs-/Fehler-Modal.
 */
export const WithoutHeader = meta.story({
  args: {
    showHeader: false,
    align: "center",
    maxWidth: "max-w-[560px]",
    children: (
      <div className="px-9 py-10 text-[15px] text-foreground">Eigener Inhalt ohne Titel-Balken.</div>
    ),
  },
});

/**
 * @summary Unterhalb von 768 px als Vollbild (`fullscreenBelowMd`) mit Überzeile und
 * Workshop-Titel statt des Desktop-Titels.
 */
export const MobileFullscreen = meta.story({
  args: {
    fullscreenBelowMd: true,
    title: "Angebot anfordern",
    mobileEyebrow: "Angebotsanfrage",
    mobileTitle: "Storybook – Komponenten entwickeln und testen",
  },
  globals: { viewport: { value: "mobile1", isRotated: false } },
});

/** @summary Escape schließt das Modal; `onClose` wird aufgerufen. */
export const CloseWithEscape = meta.story({
  tags: ["!manifest"],
  play: async ({ args, userEvent }) => {
    await userEvent.keyboard("{Escape}");
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
});

/** @summary Geschlossen (`open={false}`): Es wird nichts gerendert. */
export const Closed = meta.story({
  args: { open: false },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement.ownerDocument.body).queryByRole("dialog")).toBeNull();
  },
});
