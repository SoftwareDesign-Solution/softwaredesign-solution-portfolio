/**
 * @file workshop-tag-filter.stories.tsx
 * @description Stories für die Filter-Chips nach Workshop-Thema.
 * @module app/_components/sections/workshop-tag-filter.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn } from "storybook/test";

import preview from "../../../../.storybook/preview";
import WorkshopTagFilter from "./workshop-tag-filter";

const meta = preview.meta({
  component: WorkshopTagFilter,
  args: {
    tags: [
      { name: "Frontend", count: 3 },
      { name: "Backend", count: 2 },
    ],
    totalCount: 5,
    activeTag: null,
    onFilterChange: fn(),
  },
});

/** @summary „Alle“ aktiv; jeder Chip zeigt die Anzahl. Ein Klick meldet das Thema über `onFilterChange`. */
export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Alle (5)" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Backend (2)" }));
    await expect(args.onFilterChange).toHaveBeenCalledWith("Backend");
  },
});

/** @summary Ein Thema ist aktiv. */
export const ActiveTag = meta.story({
  args: { activeTag: "Frontend" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Frontend (3)" })).toHaveAttribute("aria-pressed", "true");
  },
});
