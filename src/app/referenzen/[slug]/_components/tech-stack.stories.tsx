/**
 * @file tech-stack.stories.tsx
 * @description Stories für die Technologie-Übersicht einer Projektseite.
 * @module app/referenzen/[slug]/_components/tech-stack.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../../.storybook/preview";
import TechStack from "./tech-stack";

const meta = preview.meta({
  component: TechStack,
  args: { stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"] },
});

/** @summary Einfache Liste der Technologien. */
export const Default = meta.story({});

/** @summary Nach Gruppen sortiert und mit eigenem Titel. */
export const Grouped = meta.story({
  args: {
    titel: "Womit die Varianten gebaut sind.",
    gruppen: [
      { name: "Frontend", technologien: ["Vue.js", "React", "Next.js"] },
      { name: "Styling", technologien: ["Tailwind CSS"] },
      { name: "Tests", technologien: ["Vitest", "Cypress"] },
    ],
  },
});
