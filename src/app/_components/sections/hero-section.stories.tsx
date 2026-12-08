/**
 * @file hero-section.stories.tsx
 * @description Stories für den Hero der Startseite mit Kennzahlen und den nächsten Workshops.
 * @module app/_components/sections/hero-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { WORKSHOPS } from "../../../../.storybook/fixtures/workshops";
import preview from "../../../../.storybook/preview";
import HeroSection from "./hero-section";

const meta = preview.meta({
  component: HeroSection,
  args: { workshops: WORKSHOPS },
  parameters: { layout: "fullscreen" },
});

/**
 * @summary Einstieg der Startseite: Überschrift, Kennzahlen und rechts eine Karte mit den
 * nächsten drei buchbaren Workshops, nach Datum sortiert.
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    const karte = canvas.getByRole("complementary", { name: "Nächste Workshops" });
    // Frühester buchbarer Termin zuerst (ASP.NET Core im Februar)
    await expect(karte.querySelector("li")).toHaveTextContent("ASP.NET Core Grundkurs");
  },
});

/** @summary Ohne terminierte Workshops entfällt die Karte rechts. */
export const WithoutTermine = meta.story({
  args: { workshops: WORKSHOPS.map((workshop) => ({ ...workshop, termine: [] })) },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("complementary", { name: "Nächste Workshops" })).toBeNull();
  },
});

/** @summary Mobil: Inhalte untereinander. */
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
