/**
 * @file kontakt-section.stories.tsx
 * @description Story für die dunkle Kontakt-Sektion am Ende der Startseite.
 * @module app/_components/sections/kontakt-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../.storybook/preview";
import KontaktSection from "./kontakt-section";

const meta = preview.meta({
  component: KontaktSection,
  parameters: { layout: "fullscreen" },
});

/** @summary Die dunkle Kontakt-Sektion am Ende der Startseite; feste Inhalte, keine Props. */
export const Default = meta.story({});

/** @summary Mobil. */
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
