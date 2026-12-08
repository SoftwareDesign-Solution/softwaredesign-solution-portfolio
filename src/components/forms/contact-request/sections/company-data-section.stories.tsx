/**
 * @file company-data-section.stories.tsx
 * @description Stories für den Abschnitt Firmendaten im Kontaktformular.
 * @module components/forms/contact-request/sections/company-data-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import { getContactRequestFormDefaultValues } from "../contact-request-form-default-values";
import CompanyDataSection from "./company-data-section";

const meta = preview.meta({
  component: CompanyDataSection,
  decorators: [withForm],
  parameters: { form: { defaultValues: getContactRequestFormDefaultValues() } },
});

/** @summary Adresse, Webseite und „Bereits Kunde“ im Kontaktformular. */
export const Default = meta.story({});

/** @summary Pflichtfelder fehlen. */
export const ErrorState = meta.story({
  name: "Error",
  parameters: {
    form: { errors: { "adresse.firma": "Bitte geben Sie den Firmennamen ein.", "adresse.ort": "Bitte geben Sie den Ort ein." } },
  },
});
