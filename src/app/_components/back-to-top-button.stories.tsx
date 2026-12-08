/**
 * @file back-to-top-button.stories.tsx
 * @description Story für den schwebenden „Nach oben“-Button.
 * @module app/_components/back-to-top-button.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, waitFor } from "storybook/test";

import preview from "../../../.storybook/preview";
import { BackToTopButton } from "./back-to-top-button";

const meta = preview.meta({
  component: BackToTopButton,
  parameters: {
    layout: "fullscreen",
    // Schwebt fixiert unten rechts – in der Doku deshalb je Story ein eigenes iframe
    docs: { story: { inline: false, iframeHeight: "400px" } },
  },
  // Lange Seite, damit gescrollt werden kann
  decorators: [
    (Story) => (
      <div className="h-[2000px] p-6 text-sm text-muted">
        Nach unten scrollen: Ab 400 px erscheint unten rechts der Button.
        <Story />
      </div>
    ),
  ],
});

/** @summary Unsichtbar oben auf der Seite; erscheint ab 400 px Scrollhöhe und scrollt weich nach oben. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const button = canvas.getByRole("button", { name: "Nach oben" });
    await expect(button).toHaveClass("opacity-0");
    canvasElement.ownerDocument.defaultView?.scrollTo({ top: 800 });
    await waitFor(() => expect(button).toHaveClass("opacity-100"));
  },
});
