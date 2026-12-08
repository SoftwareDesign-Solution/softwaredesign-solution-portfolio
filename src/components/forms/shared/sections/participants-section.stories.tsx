/**
 * @file participants-section.stories.tsx
 * @description Stories für die Teilnehmer:innen-Liste; die Zeilenzahl folgt dem Feld `teilnehmerzahl`.
 * @module components/forms/shared/sections/participants-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import ParticipantsSection from "./participants-section";

const LEER = { vorname: "", nachname: "", email: "" };

const meta = preview.meta({
  component: ParticipantsSection,
  args: { num: "06" },
  decorators: [withForm],
  // Wie im echten Formular passen teilnehmerzahl und teilnehmer beim Start zusammen
  parameters: { form: { defaultValues: { teilnehmerzahl: 1, teilnehmer: [LEER] } } },
});

/** @summary Eine Person: eine Zeile mit Vorname, Nachname und E-Mail. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(await canvas.findAllByPlaceholderText("Nachname")).toHaveLength(1);
  },
});

/** @summary Drei Personen: eine Zeile je Person, Untertitel mit der Anzahl. */
export const ThreeParticipants = meta.story({
  parameters: { form: { defaultValues: { teilnehmerzahl: 3, teilnehmer: [LEER, LEER, LEER] } } },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByPlaceholderText("Nachname")).toHaveLength(3);
    await expect(canvas.getByText("· 3 Personen im Workshop")).toBeVisible();
  },
});

/** @summary Ausgefüllt mit Beispieldaten. */
export const Filled = meta.story({
  parameters: {
    form: {
      defaultValues: {
        teilnehmerzahl: 2,
        teilnehmer: [
          { vorname: "Erika", nachname: "Mustermann", email: "erika.mustermann@example.com" },
          { vorname: "Max", nachname: "Mustermann", email: "max.mustermann@example.com" },
        ],
      },
    },
  },
});

/** @summary Pflichtfelder der ersten Person fehlen. */
export const ErrorState = meta.story({
  name: "Error",
  parameters: {
    form: {
      errors: {
        "teilnehmer.0.nachname": "Bitte geben Sie den Nachnamen an.",
        "teilnehmer.0.email": "Bitte geben Sie die E-Mail an.",
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Bitte geben Sie den Nachnamen an.")).toBeVisible();
  },
});
