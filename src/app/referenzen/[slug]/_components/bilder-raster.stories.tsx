/**
 * @file bilder-raster.stories.tsx
 * @description Stories für das Bilder-Raster einer Projektseite.
 * @module app/referenzen/[slug]/_components/bilder-raster.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import BilderRaster from "./bilder-raster";

const meta = preview.meta({
  component: BilderRaster,
  // Platzhalterbilder aus public/, damit Stories ohne Blob-Storage laufen
  args: {
    projektId: "travel-planner",
    bilder: [
  { src: "/assets/SoftwareDesign-Solution.png", alt: "Startseite (Platzhalterbild)", bildunterschrift: "Startseite" },
  { src: "/assets/SoftwareDesign-Solution-dark.png", alt: "Startseite im Dark Mode (Platzhalterbild)", bildunterschrift: "Dark Mode" },
  { src: "/assets/SoftwareDesign-Solution.png", alt: "Workshop-Seite (Platzhalterbild)", bildunterschrift: "Workshop-Seite" },
],
  },
});

/** @summary Raster mit Vorschaubildern; jedes Bild verlinkt auf seine Einzelansicht. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("link")[0]).toHaveAttribute("href", "/referenzen/travel-planner/bild/0");
  },
});
