/**
 * @file leistung-hero.stories.tsx
 * @description Stories für den Kopf einer Leistungs-Detailseite.
 * @module app/leistungen/[slug]/_components/leistung-hero.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { LEISTUNGEN } from "@/data/leistungen";

import preview from "../../../../../.storybook/preview";
import LeistungHero from "./leistung-hero";

const meta = preview.meta({
  component: LeistungHero,
  args: { leistung: LEISTUNGEN[0] },
  parameters: { layout: "fullscreen" },
});

/** @summary Hero einer Leistung (Daten aus `data/leistungen.ts`) mit H1 und Call-to-Action. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toBeVisible();
  },
});

/** @summary Leistung „Webentwicklung“ mit anderem Text und anderer Länge. */
export const Webentwicklung = meta.story({ args: { leistung: LEISTUNGEN[2] } });
