/**
 * @file company-address-section.stories.tsx
 * @description Stories für den Abschnitt „Firma & Adresse“: leer, ausgefüllt und mit Fehlern.
 * @module components/forms/shared/sections/company-address-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import CompanyAddressSection from "./company-address-section";

const meta = preview.meta({
  component: CompanyAddressSection,
  args: { num: "03" },
  decorators: [withForm],
});

/** @summary Leerer Abschnitt mit Firma, Straße, PLZ, Ort und optionaler Webseite. */
export const Empty = meta.story({});

/** @summary Ausgefüllt mit einer Beispieladresse. */
export const Filled = meta.story({
  parameters: {
    form: {
      defaultValues: {
        adresse: { firma: "Musterfirma GmbH", strasse: "Beispielweg 12", plz: "12345", ort: "Musterstadt" },
        webseite: "https://www.example.com",
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByDisplayValue("Musterfirma GmbH")).toBeVisible();
  },
});

/** @summary Pflichtfelder nicht ausgefüllt: Fehlermeldungen unter Firma, Straße, PLZ und Ort. */
export const ErrorState = meta.story({
  name: "Error",
  parameters: {
    form: {
      errors: {
        "adresse.firma": "Bitte geben Sie den Firmennamen ein.",
        "adresse.strasse": "Bitte geben Sie die Straße ein.",
        "adresse.plz": "Bitte geben Sie die Postleitzahl ein.",
        "adresse.ort": "Bitte geben Sie den Ort ein.",
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Bitte geben Sie den Firmennamen ein.")).toBeVisible();
  },
});
