/**
 * @file summary-section.stories.tsx
 * @description Stories für die Preis-Zusammenfassung im Buchungs- und Angebotsformular.
 * @module components/forms/shared/sections/summary-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import type { Workshop } from "@/types/workshop";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import SummarySection from "./summary-section";

// Minimaler Workshop: Für die Zusammenfassung zählen Titel, Dauer und Preis
const WORKSHOP: Workshop = { id: 1, slug: "storybook", titel: "Storybook", preis: 1490, dauer: 3, active: true };

const meta = preview.meta({
  component: SummarySection,
  args: { title: "Zusammenfassung", workshop: WORKSHOP },
  decorators: [withForm],
  parameters: {
    form: {
      defaultValues: {
        teilnehmerzahl: 2,
        termin: { id: 1, datumVon: "2027-05-11", datumBis: "2027-05-13" },
      },
    },
  },
});

/**
 * @summary Buchung: Workshop × Teilnehmerzahl, gewählter Termin, Zwischensumme, 19 % USt. und
 * Gesamtbetrag; rechnet live mit den Formularwerten.
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/3\.546,20/)).toBeVisible();
  },
});

/** @summary Noch kein Termin gewählt. */
export const WithoutTermin = meta.story({
  parameters: { form: { defaultValues: { termin: null } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Kein Termin ausgewählt")).toBeVisible();
  },
});

/** @summary Mit eingelöstem Gutschein als eigene Zeile. */
export const WithDiscount = meta.story({
  args: { discount: { amount: 298, label: "CODE2027" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Gutschein · CODE2027")).toBeVisible();
  },
});

/**
 * @summary Angebotsanfrage: Termin „Nach Absprache“ und angepasster Themenumfang
 * („8 von 12“ Themen).
 */
export const QuoteRequest = meta.story({
  args: {
    title: "Voraussichtliche Angebotssumme",
    noTerminLabel: "Nach Absprache",
    themenumfang: { angepasst: true, gesamt: 12, gewaehlt: 8 },
  },
  parameters: { form: { defaultValues: { termin: null } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("8 von 12")).toBeVisible();
  },
});

/** @summary Mobil mit kürzerem Titel (`mobileTitle`) und zweizeiliger Workshop-Zeile. */
export const Mobile = meta.story({
  args: { mobileTitle: "Summe" },
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
