/**
 * @file back-link.stories.tsx
 * @description Story für den Zurück-Link zur Referenzen-Übersicht.
 * @module app/referenzen/[slug]/_components/back-link.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import BackLink from "./back-link";

const meta = preview.meta({ component: BackLink });

/** @summary Link zurück zur Referenzen-Übersicht oben auf einer Projektseite. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link")).toHaveAttribute("href", "/referenzen");
  },
});
