/**
 * @file workshop-zielgruppe.stories.tsx
 * @description Stories für Zielgruppe und Voraussetzungen der Workshop-Seite.
 * @module app/workshops/[slug]/_components/workshop-zielgruppe.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { STORYBOOK_WORKSHOP } from "../../../../../.storybook/fixtures/workshops";
import preview from "../../../../../.storybook/preview";
import WorkshopZielgruppe from "./workshop-zielgruppe";

const meta = preview.meta({
  component: WorkshopZielgruppe,
  args: { zielgruppe: STORYBOOK_WORKSHOP.zielgruppe!, voraussetzungen: STORYBOOK_WORKSHOP.voraussetzungen! },
});

/** @summary Zwei Karten nebeneinander (ab `lg`): Zielgruppe und Voraussetzungen. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Zielgruppe" })).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Voraussetzungen" })).toBeVisible();
  },
});

/** @summary Ohne Voraussetzungen: Die leere Karte entfällt. */
export const OnlyZielgruppe = meta.story({
  args: { voraussetzungen: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("heading", { name: "Voraussetzungen" })).toBeNull();
  },
});
