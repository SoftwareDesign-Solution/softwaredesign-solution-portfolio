/**
 * @file trainer-profil.stories.tsx
 * @description Stories für das Trainer-Profil der Workshop-Seite.
 * @module app/workshops/[slug]/_components/trainer-profil.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { STORYBOOK_WORKSHOP } from "../../../../../.storybook/fixtures/workshops";
import preview from "../../../../../.storybook/preview";
import TrainerProfil from "./trainer-profil";

const meta = preview.meta({
  component: TrainerProfil,
  args: { trainer: STORYBOOK_WORKSHOP.trainer! },
});

/** @summary Initialen als Platzhalter-Avatar, Name, Titel und Bio (Zeilenumbrüche bleiben erhalten). */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("MK")).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 3, name: "Manuel Kübler" })).toBeVisible();
  },
});

/** @summary Langer Name: Initialen bleiben bei zwei Buchstaben. */
export const LongName = meta.story({
  args: { trainer: { ...STORYBOOK_WORKSHOP.trainer!, name: "Erika Maria Mustermann-Beispiel" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("EM")).toBeVisible();
  },
});
