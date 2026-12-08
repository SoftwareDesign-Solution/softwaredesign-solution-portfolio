/**
 * @file address-fields.stories.tsx
 * @description Stories für das wiederverwendbare Adress-Feldset (Firma, Straße, PLZ, Ort).
 * @module components/forms/shared/address-fields.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../.storybook/preview";
import { withForm } from "../../../../.storybook/with-form";
import AddressFields from "./address-fields";

const meta = preview.meta({
  component: AddressFields,
  args: { name: "adresse" },
  decorators: [withForm],
});

/**
 * @summary Leeres Adress-Feldset; `name` legt das Präfix im Formular fest
 * (`adresse` oder `rechnungsadresse`).
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("textbox")).toHaveLength(4);
  },
});

/** @summary Ausgefüllt. */
export const Filled = meta.story({
  parameters: {
    form: {
      defaultValues: {
        adresse: { firma: "Musterfirma GmbH", strasse: "Beispielweg 12", plz: "12345", ort: "Musterstadt" },
      },
    },
  },
});

/** @summary Pflichtfelder fehlen: Fehlermeldung unter jedem Feld. */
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
    await expect(await canvas.findAllByRole("alert")).toHaveLength(4);
  },
});
