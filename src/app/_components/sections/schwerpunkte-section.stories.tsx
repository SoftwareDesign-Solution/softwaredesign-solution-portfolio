/**
 * @file schwerpunkte-section.stories.tsx
 * @description Story für die Schwerpunkte-Sektion der Startseite.
 * @module app/_components/sections/schwerpunkte-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../.storybook/preview";
import SchwerpunkteSection from "./schwerpunkte-section";

const meta = preview.meta({
  component: SchwerpunkteSection,
  parameters: { layout: "fullscreen" },
});

/** @summary Die Schwerpunkte-Sektion der Startseite; feste Inhalte, keine Props. */
export const Default = meta.story({});

/** @summary Mobil. */
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
