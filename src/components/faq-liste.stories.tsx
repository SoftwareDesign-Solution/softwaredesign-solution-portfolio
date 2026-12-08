/**
 * @file faq-liste.stories.tsx
 * @description Stories für die aufklappbare FAQ-Liste.
 * @module components/faq-liste.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { WORKSHOP_FAQ } from "@/data/workshop-faq";

import preview from "../../.storybook/preview";
import FaqListe from "./faq-liste";

const meta = preview.meta({
  component: FaqListe,
  args: { fragen: WORKSHOP_FAQ },
});

/**
 * @summary FAQ mit nativen `<details>`-Elementen; die erste Frage ist offen, alle weiteren
 * klappen per Klick auf. Hier mit den FAQ der Workshop-Seiten.
 */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const zweite = canvas.getByText(WORKSHOP_FAQ[1].frage);
    await expect(zweite.closest("details")).not.toHaveAttribute("open");
    await userEvent.click(zweite);
    await expect(zweite.closest("details")).toHaveAttribute("open");
  },
});

/** @summary Eine einzelne Frage. */
export const Single = meta.story({
  args: { fragen: WORKSHOP_FAQ.slice(0, 1) },
});
