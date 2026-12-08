/**
 * @file contact-person-section.stories.tsx
 * @description Stories für den Abschnitt „Ansprechpartner“: leer, ausgefüllt und mit Fehlern.
 * @module components/forms/shared/sections/contact-person-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import ContactPersonSection from "./contact-person-section";

const meta = preview.meta({
  component: ContactPersonSection,
  args: { num: "04" },
  decorators: [withForm],
});

/** @summary Leerer Abschnitt mit Anrede, Vor- und Nachname, E-Mail und Telefon. */
export const Empty = meta.story({});

/** @summary Ausgefüllt mit Beispieldaten. */
export const Filled = meta.story({
  parameters: {
    form: {
      defaultValues: {
        ansprechpartner: {
          anrede: "Frau",
          vorname: "Erika",
          nachname: "Mustermann",
          email: "erika.mustermann@example.com",
          telefon: "0123 456789",
        },
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByDisplayValue("erika.mustermann@example.com")).toBeVisible();
  },
});

/** @summary Pflichtfelder nicht ausgefüllt bzw. ungültige E-Mail-Adresse. */
export const ErrorState = meta.story({
  name: "Error",
  parameters: {
    form: {
      errors: {
        "ansprechpartner.anrede": "Pflichtfeld",
        "ansprechpartner.vorname": "Pflichtfeld",
        "ansprechpartner.nachname": "Pflichtfeld",
        "ansprechpartner.email": "Ungültige E-Mail-Adresse",
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Ungültige E-Mail-Adresse")).toBeVisible();
  },
});
