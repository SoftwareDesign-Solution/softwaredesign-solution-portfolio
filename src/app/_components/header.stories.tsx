/**
 * @file header.stories.tsx
 * @description Stories für den Seiten-Header mit Logo, Desktop-Navigation und mobilem Menü.
 * @module app/_components/header.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import Header from "./header";

const meta = preview.meta({
  component: Header,
  parameters: {
    layout: "fullscreen",
    nextjs: { navigation: { pathname: "/" } },
  },
});

/** @summary Desktop: Logo links, Navigation mit Theme-Umschalter rechts. */
export const Desktop = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Workshops" })).toBeVisible();
  },
});

/**
 * @summary Mobil (unter 768 px): Navigation ausgeblendet, stattdessen Hamburger-Button,
 * der das Slide-in-Menü öffnet.
 */
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Menü öffnen" }));
    await expect(canvas.getByRole("button", { name: "Menü schließen" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Anfragen" })).toBeVisible();
  },
});
