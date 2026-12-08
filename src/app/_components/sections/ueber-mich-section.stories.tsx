/**
 * @file ueber-mich-section.stories.tsx
 * @description Story für die Über-mich-Sektion der Startseite.
 * @module app/_components/sections/ueber-mich-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../.storybook/preview";
import UeberMichSection from "./ueber-mich-section";

const meta = preview.meta({
  component: UeberMichSection,
  parameters: { layout: "fullscreen" },
});

/** @summary Die Über-mich-Sektion der Startseite; feste Inhalte, keine Props. */
export const Default = meta.story({});

/** @summary Mobil. */
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
