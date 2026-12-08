/**
 * @file workshop-browser.stories.tsx
 * @description Stories für die filterbare Workshop-Liste der Startseite.
 * @module app/_components/sections/workshop-browser.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { WORKSHOPS } from "../../../../.storybook/fixtures/workshops";
import preview from "../../../../.storybook/preview";
import WorkshopBrowser from "./workshop-browser";

const meta = preview.meta({
  component: WorkshopBrowser,
  args: { workshops: WORKSHOPS },
  decorators: [
    (Story) => (
      <div className="max-w-5xl">
        <Story />
      </div>
    ),
  ],
});

/** @summary Filter-Chips nach Thema und darunter die Workshop-Zeilen; ein Klick filtert die Liste. */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
    await userEvent.click(canvas.getByRole("button", { name: "Backend (2)" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
    await userEvent.click(canvas.getByRole("button", { name: "Alle (5)" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
  },
});

/** @summary Workshops ohne Tag: Es gibt nur den Chip „Alle“. */
export const WithoutTags = meta.story({
  args: { workshops: WORKSHOPS.map((workshop) => ({ ...workshop, tag: undefined })) },
});
