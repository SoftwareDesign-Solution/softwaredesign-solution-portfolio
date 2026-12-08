/**
 * @file contact-data-section.stories.tsx
 * @description Stories für den Abschnitt Kontaktdaten im Kontaktformular.
 * @module components/forms/contact-request/sections/contact-data-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import { getContactRequestFormDefaultValues } from "../contact-request-form-default-values";
import ContactDataSection from "./contact-data-section";

const meta = preview.meta({
  component: ContactDataSection,
  decorators: [withForm],
  parameters: { form: { defaultValues: getContactRequestFormDefaultValues() } },
});

/** @summary Anrede (Dropdown), Name, E-Mail und Telefon. */
export const Default = meta.story({});

/** @summary Pflichtfelder fehlen bzw. ungültige E-Mail. */
export const ErrorState = meta.story({
  name: "Error",
  parameters: {
    form: { errors: { "ansprechpartner.nachname": "Pflichtfeld", "ansprechpartner.email": "Ungültige E-Mail-Adresse" } },
  },
});
