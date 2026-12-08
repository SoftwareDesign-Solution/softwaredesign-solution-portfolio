/**
 * @file workshops-section.stories.tsx
 * @description Story für die Workshop-Sektion der Startseite.
 * @module app/_components/sections/workshops-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { WORKSHOPS } from "../../../../.storybook/fixtures/workshops";
import preview from "../../../../.storybook/preview";
import WorkshopsSection from "./workshops-section";

const meta = preview.meta({
  component: WorkshopsSection,
  args: { workshops: WORKSHOPS },
  parameters: { layout: "fullscreen" },
});

/** @summary Überschrift „Wissen mit Praxisbezug.“, Link zum Inhouse-Angebot und filterbare Liste. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Inhouse-Angebot anfordern/ })).toHaveAttribute("href", "/anfrage");
  },
});
