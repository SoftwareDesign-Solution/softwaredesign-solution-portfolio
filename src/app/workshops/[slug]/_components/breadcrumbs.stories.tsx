/**
 * @file breadcrumbs.stories.tsx
 * @description Story für die Brotkrumen-Navigation der Workshop-Detailseite.
 * @module app/workshops/[slug]/_components/breadcrumbs.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import Breadcrumbs from "./breadcrumbs";

const meta = preview.meta({
  component: Breadcrumbs,
  args: {
    items: [
      { label: "Start", href: "/" },
      { label: "Workshops", href: "/#workshops" },
      { label: "Storybook", href: "" },
    ],
  },
});

/** @summary Pfad zur aktuellen Seite; alle Einträge außer dem letzten sind Links. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("link")).toHaveLength(2);
    await expect(canvas.getByText("Storybook")).not.toHaveAttribute("href");
  },
});
