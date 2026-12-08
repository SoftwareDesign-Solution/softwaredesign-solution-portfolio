/**
 * @file desktop-navbar.stories.tsx
 * @description Stories für die Desktop-Navigation im Header.
 * @module app/_components/desktop-navbar.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import DesktopNavbar from "./desktop-navbar";

const meta = preview.meta({
  component: DesktopNavbar,
  parameters: { nextjs: { navigation: { pathname: "/" } } },
});

/** @summary Navigation ab 768 px: Sprungmarken, Referenzen, Theme-Umschalter und „Anfragen“. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Workshops" })).toHaveAttribute("href", "/#workshops");
    await expect(canvas.getByRole("link", { name: "Anfragen" })).toBeVisible();
  },
});

/** @summary Auf der Anfrage-Seite selbst entfällt der Button „Anfragen“. */
export const OnAnfragePage = meta.story({
  parameters: { nextjs: { navigation: { pathname: "/anfrage" } } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link", { name: "Anfragen" })).toBeNull();
  },
});
