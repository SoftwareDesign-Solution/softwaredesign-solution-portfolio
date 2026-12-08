/**
 * @file leistungen-section.stories.tsx
 * @description Story für die Leistungen-Sektion der Startseite mit den Angebots-Kacheln.
 * @module app/_components/sections/leistungen-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../.storybook/preview";
import LeistungenSection from "./leistungen-section";

const meta = preview.meta({
  component: LeistungenSection,
  parameters: { layout: "fullscreen" },
});

/** @summary Die Leistungen-Sektion der Startseite mit den Angebots-Kacheln; feste Inhalte, keine Props. */
export const Default = meta.story({});

/** @summary Mobil. */
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
