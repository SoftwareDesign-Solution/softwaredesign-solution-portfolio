/**
 * @file workshop-details.stories.tsx
 * @description Stories für den Inhaltsteil der Workshop-Detailseite: setzt Überblick, Agenda,
 * Zielgruppe, Trainer und FAQ zusammen.
 * @module app/workshops/[slug]/_components/workshop-details.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { STORYBOOK_WORKSHOP } from "../../../../../.storybook/fixtures/workshops";
import preview from "../../../../../.storybook/preview";
import WorkshopDetails from "./workshop-details";

const meta = preview.meta({
  component: WorkshopDetails,
  args: STORYBOOK_WORKSHOP,
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
});

/**
 * @summary Sprungnavigation und alle Abschnitte; die Agenda zeigt je Tag Titel und Inhalte,
 * ab `sm` zweispaltig.
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation", { name: "Abschnitte" })).toBeVisible();
    await expect(canvas.getByRole("region", { name: "Tagesablauf" })).toHaveTextContent("Setup, Stories und Dokumentation");
    // Alle fünf Abschnitte sind sichtbar und in der Sprungnavigation verlinkt
    await expect(canvas.getByRole("navigation", { name: "Abschnitte" }).querySelectorAll("a")).toHaveLength(5);
  },
});

/**
 * @summary Ohne Agenda, Zielgruppe, Voraussetzungen und Trainer, z. B. bei einem neu angelegten
 * Workshop: Die Abschnitte und ihre Sprungmarken entfallen.
 */
export const Minimal = meta.story({
  args: { agenda: undefined, zielgruppe: undefined, voraussetzungen: undefined, trainer: undefined },
  play: async ({ canvas }) => {
    const navigation = canvas.getByRole("navigation", { name: "Abschnitte" });
    await expect(navigation.querySelectorAll("a")).toHaveLength(2);
  },
});
