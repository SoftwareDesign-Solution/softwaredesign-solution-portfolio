/**
 * @file project-nav.stories.tsx
 * @description Stories für die Vor/Zurück-Navigation zwischen Projektseiten.
 * @module app/referenzen/[slug]/_components/project-nav.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import ProjectNav from "./project-nav";

const meta = preview.meta({
  component: ProjectNav,
  args: {
    vorheriges: { slug: "portfolio-workshop-plattform", titel: "Portfolio & Workshop-Plattform" },
    naechstes: { slug: "partnerportal-urbanoffers", titel: "Partnerportal" },
  },
});

/** @summary Links zum vorherigen und nächsten Projekt mit Detailseite. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("link")).toHaveLength(2);
  },
});

/** @summary Erstes Projekt: nur „Nächstes“. */
export const OnlyNext = meta.story({
  args: { vorheriges: undefined },
});

/** @summary Letztes Projekt: nur „Vorheriges“. */
export const OnlyPrevious = meta.story({
  args: { naechstes: undefined },
});
