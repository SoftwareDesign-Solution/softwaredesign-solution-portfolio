/**
 * @file appointment-selection-section.stories.tsx
 * @description Stories für die Terminauswahl: verfügbare, knappe und ausgebuchte Termine,
 * keine Termine, „Termin nach Absprache“ und Validierungsfehler.
 * @module components/forms/shared/sections/appointment-selection-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import type { Termin } from "@/types/termin";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import AppointmentSelectionSection from "./appointment-selection-section";

// Beispieltermine mit allen drei Status, damit jede Kartenvariante sichtbar ist
const TERMINE: Termin[] = [
  { id: 1, workshop_id: 1, datumVon: "2027-05-11", datumBis: "2027-05-13", format: "Remote", status: "verfuegbar", active: true },
  { id: 2, workshop_id: 1, datumVon: "2027-06-08", datumBis: "2027-06-10", format: "Remote", status: "restplaetze", active: true },
  { id: 3, workshop_id: 1, datumVon: "2027-03-16", datumBis: "2027-03-18", format: "Remote", status: "ausgebucht", active: true },
];

const meta = preview.meta({
  component: AppointmentSelectionSection,
  args: { num: "01", termine: TERMINE },
  decorators: [withForm],
});

/**
 * @summary Terminauswahl im Buchungsformular: Karten mit Status (verfügbar, Restplätze, ausgebucht).
 * Ausgebuchte Termine sind sichtbar, aber nicht auswählbar.
 */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const [verfuegbar, restplaetze, ausgebucht] = canvas.getAllByRole("radio");
    await expect(ausgebucht).toBeDisabled();
    await userEvent.click(restplaetze);
    await expect(restplaetze).toBeChecked();
    await expect(verfuegbar).not.toBeChecked();
  },
});

/** @summary Ein Termin ist bereits gewählt, z. B. wenn das Formular von der Workshop-Seite mit Termin geöffnet wird. */
export const Selected = meta.story({
  parameters: { form: { defaultValues: { termin: { id: 1, datumVon: "2027-05-11", datumBis: "2027-05-13" } } } },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("radio")[0]).toBeChecked();
  },
});

/** @summary Keine Termine geplant: Hinweis, dass die Anfrage trotzdem möglich ist. */
export const NoTermine = meta.story({
  args: { termine: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Aktuell sind keine Termine geplant/)).toBeVisible();
  },
});

/**
 * @summary Angebotsanfrage mit zusätzlicher Karte „Termin nach Absprache“ (`allowFlexibleDate`);
 * deren Auswahl hebt einen gewählten Termin wieder auf.
 */
export const FlexibleDate = meta.story({
  args: { allowFlexibleDate: true },
  play: async ({ canvas, userEvent }) => {
    const radios = canvas.getAllByRole("radio");
    await userEvent.click(radios[0]);
    await userEvent.click(radios[3]);
    await expect(radios[3]).toBeChecked();
    await expect(radios[0]).not.toBeChecked();
  },
});

/** @summary Validierungsfehler, wenn ohne Termin abgeschickt wird. */
export const ErrorState = meta.story({
  name: "Error",
  parameters: { form: { errors: { termin: "Bitte wählen Sie einen Termin aus." } } },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Bitte wählen Sie einen Termin aus.")).toBeVisible();
  },
});
