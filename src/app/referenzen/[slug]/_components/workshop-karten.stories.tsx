/**
 * @file workshop-karten.stories.tsx
 * @description Stories für die Karten der Workshops, die zu einem Projekt passen.
 * @module app/referenzen/[slug]/_components/workshop-karten.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { WORKSHOPS } from "../../../../../.storybook/fixtures/workshops";
import preview from "../../../../../.storybook/preview";
import WorkshopKarten from "./workshop-karten";

const meta = preview.meta({
  component: WorkshopKarten,
  args: { workshops: WORKSHOPS.slice(0, 3) },
});

/** @summary Verlinkte Workshop-Karten mit Dauer, nächstem Termin und Preis, z. B. auf der Travel-Planner-Seite. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("link")).toHaveLength(3);
  },
});

/** @summary Ein einzelner Workshop. */
export const Single = meta.story({
  args: { workshops: WORKSHOPS.slice(0, 1) },
});
