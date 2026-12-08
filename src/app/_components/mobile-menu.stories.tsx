/**
 * @file mobile-menu.stories.tsx
 * @description Stories für das mobile Slide-in-Menü mit Navigation, Theme-Umschalter und „Anfragen“.
 * @module app/_components/mobile-menu.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn } from "storybook/test";

import preview from "../../../.storybook/preview";
import MobileMenu from "./mobile-menu";

const meta = preview.meta({
  component: MobileMenu,
  args: { isOpen: true, onClose: fn() },
  // Das Menü ist nur unterhalb von md sichtbar
  globals: { viewport: { value: "mobile1", isRotated: false } },
  parameters: {
    layout: "fullscreen",
    // Overlay über die ganze Seite – in der Doku deshalb je Story ein eigenes iframe
    docs: { story: { inline: false, iframeHeight: "640px" } },
  },
});

/**
 * @summary Geöffnetes Menü mit allen Navigationspunkten; ein Klick auf einen Link
 * schließt das Menü über `onClose`.
 */
export const Open = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("link", { name: "Anfragen" })).toHaveAttribute("href", "/anfrage");
    await userEvent.click(canvas.getByRole("link", { name: "Referenzen" }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
});

/** @summary Schließen über das X oben rechts. */
export const CloseButton = meta.story({
  tags: ["!manifest"],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Schließen" }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
});

/** @summary Geschlossen: Es wird nichts gerendert. */
export const Closed = meta.story({
  args: { isOpen: false },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link")).toBeNull();
  },
});
