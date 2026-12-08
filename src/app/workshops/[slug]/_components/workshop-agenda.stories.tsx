/**
 * @file workshop-agenda.stories.tsx
 * @description Stories für den Tagesablauf (Agenda) der Workshop-Seite.
 * @module app/workshops/[slug]/_components/workshop-agenda.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { STORYBOOK_WORKSHOP } from "../../../../../.storybook/fixtures/workshops";
import preview from "../../../../../.storybook/preview";
import WorkshopAgenda from "./workshop-agenda";

const meta = preview.meta({
  component: WorkshopAgenda,
  args: { agenda: STORYBOOK_WORKSHOP.agenda! },
});

/**
 * @summary Zeitleiste mit einem Eintrag je Tag: „Tag n · x Themen“, Titel und nummerierte
 * Inhalte; ab `sm` zweispaltig, spaltenweise gefüllt.
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Tag 1 · 3 Themen")).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 3, name: "Komponenten mit KI weiterentwickeln und prüfen" })).toBeVisible();
  },
});

/** @summary Ein Tag mit sechs Inhalten: zeigt die spaltenweise Füllung (01–03 links, 04–06 rechts). */
export const SixTopics = meta.story({
  args: {
    agenda: [
      {
        titel: "Setup, Stories und Dokumentation",
        inhalte: [
          "Storybook 11 in den Entwicklungsprozess einordnen",
          "Storybook in einem React-Projekt mit TypeScript und Vite einrichten",
          "Typisierte Stories mit CSF Factories erstellen",
          "Args, Controls, Actions und Parameter einsetzen",
          "Lade-, Fehler- und Leerzustände mit Testdaten und API-Mocks abbilden",
          "Komponenten mit Autodocs und MDX dokumentieren",
        ],
      },
    ],
  },
});

/** @summary Ein Tag mit nur einem Inhalt: „1 Thema“ im Singular. */
export const SingleTopic = meta.story({
  args: { agenda: [{ titel: "Einführung", inhalte: ["Überblick und Ziele"] }] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Tag 1 · 1 Thema")).toBeVisible();
  },
});
