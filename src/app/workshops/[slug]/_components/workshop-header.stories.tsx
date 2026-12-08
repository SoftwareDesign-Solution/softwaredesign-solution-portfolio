/**
 * @file workshop-header.stories.tsx
 * @description Stories für den Kopf der Workshop-Detailseite mit Brotkrumen, Titel und Eckdaten.
 * @module app/workshops/[slug]/_components/workshop-header.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { STORYBOOK_WORKSHOP } from "../../../../../.storybook/fixtures/workshops";
import preview from "../../../../../.storybook/preview";
import WorkshopHeader from "./workshop-header";

const meta = preview.meta({
  component: WorkshopHeader,
  // Die Komponente bekommt den Workshop als Props (<WorkshopHeader {...workshop} />)
  args: STORYBOOK_WORKSHOP,
});

/**
 * @summary Titel als H1, Kurzbeschreibung und Eckdaten (Dauer, Format, Sprache, nächster
 * buchbarer Termin).
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveTextContent("Storybook");
    await expect(canvas.getByText("Workshop · Frontend")).toBeVisible();
  },
});

/** @summary Ohne buchbaren Termin: „In Planung“. */
export const InPlanung = meta.story({
  name: "In Planung",
  args: { termine: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("In Planung")).toBeVisible();
  },
});

/** @summary Langer Titel bricht sauber um. */
export const LongTitle = meta.story({
  args: { titel: "SAP Business One Service Layer – Webanwendungen mit Node.js und TypeScript" },
});
