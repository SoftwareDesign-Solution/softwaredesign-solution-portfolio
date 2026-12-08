/**
 * @file project-hero.stories.tsx
 * @description Stories für den Kopf einer Referenz-Projektseite.
 * @module app/referenzen/[slug]/_components/project-hero.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import ProjectHero from "./project-hero";

const meta = preview.meta({
  component: ProjectHero,
  args: {
    kunde: "Eigenprojekt",
    titel: "Travel Planner",
    beschreibung: "Einheitliche Demo-Anwendung für die Vue.js-, React- und Next.js-Workshops.",
  },
  parameters: { layout: "fullscreen" },
});

/** @summary Kunde, Projekttitel als H1, Beschreibung und Call-to-Action „Ähnliches Projekt anfragen“. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveTextContent("Travel Planner");
  },
});

/** @summary Mit eigenem Call-to-Action-Text. */
export const CustomCta = meta.story({
  args: { ctaText: "Workshop anfragen" },
});
