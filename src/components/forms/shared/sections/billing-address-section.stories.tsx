/**
 * @file billing-address-section.stories.tsx
 * @description Stories für den Abschnitt „Rechnungsadresse“: Checkbox für eine abweichende
 * Adresse, die die Adressfelder einblendet.
 * @module components/forms/shared/sections/billing-address-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import BillingAddressSection from "./billing-address-section";

const meta = preview.meta({
  component: BillingAddressSection,
  args: { num: "05" },
  decorators: [withForm],
  parameters: { form: { defaultValues: { abweichendeRechnungsadresse: false } } },
});

/**
 * @summary Standard: Rechnung an die Firmenadresse. Erst das Häkchen bei
 * „Abweichende Rechnungsadresse verwenden“ blendet die Adressfelder ein.
 */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryAllByRole("textbox")).toHaveLength(0);
    await userEvent.click(canvas.getByRole("checkbox", { name: "Abweichende Rechnungsadresse verwenden" }));
    await expect(canvas.getAllByRole("textbox")).toHaveLength(4);
  },
});

/** @summary Abweichende Rechnungsadresse ist gewählt und ausgefüllt. */
export const AlternativeAddress = meta.story({
  parameters: {
    form: {
      defaultValues: {
        abweichendeRechnungsadresse: true,
        rechnungsadresse: { firma: "Musterfirma GmbH – Buchhaltung", strasse: "Postfach 100", plz: "12345", ort: "Musterstadt" },
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("checkbox")).toBeChecked();
    await expect(canvas.getByDisplayValue("Postfach 100")).toBeVisible();
  },
});
