/**
 * @file footer.stories.tsx
 * @description Story für den Seiten-Footer mit den Links zu den Rechtstexten.
 * @module app/_components/footer.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import Footer from "./footer";

const meta = preview.meta({
  component: Footer,
  parameters: { layout: "fullscreen" },
});

/** @summary Footer am Seitenende mit Impressum, Datenschutz und AGB. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Impressum" })).toHaveAttribute("href", "/impressum");
  },
});
