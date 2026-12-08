/**
 * @file workshop-ueberblick.stories.tsx
 * @description Stories für den Überblick der Workshop-Seite mit Beschreibung und Lernzielen.
 * @module app/workshops/[slug]/_components/workshop-ueberblick.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { STORYBOOK_WORKSHOP } from "../../../../../.storybook/fixtures/workshops";
import preview from "../../../../../.storybook/preview";
import WorkshopUeberblick from "./workshop-ueberblick";

const meta = preview.meta({
  component: WorkshopUeberblick,
  args: { beschreibung: STORYBOOK_WORKSHOP.beschreibung, lernziele: STORYBOOK_WORKSHOP.lernziele! },
});

/**
 * @summary Beschreibung als HTML aus der Datenbank und Karte „Was Sie mitnehmen“ mit den
 * Lernzielen, ab `md` zweispaltig.
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Was Sie mitnehmen" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(STORYBOOK_WORKSHOP.lernziele!.length);
  },
});

/** @summary Ohne Lernziele: nur die Beschreibung. */
export const WithoutLernziele = meta.story({
  args: { lernziele: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("heading", { name: "Was Sie mitnehmen" })).toBeNull();
  },
});
