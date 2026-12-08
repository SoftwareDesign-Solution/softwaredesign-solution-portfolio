/**
 * @file workshop-faq-abschnitt.stories.tsx
 * @description Story für den FAQ-Abschnitt der Workshop-Seite.
 * @module app/workshops/[slug]/_components/workshop-faq-abschnitt.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import WorkshopFaqAbschnitt from "./workshop-faq-abschnitt";

const meta = preview.meta({
  component: WorkshopFaqAbschnitt,
});

/** @summary Häufige Fragen aus `data/workshop-faq.ts` mit Link zur Anfrage-Seite für weitere Fragen. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Schreiben Sie mir." })).toHaveAttribute("href", "/anfrage");
  },
});
