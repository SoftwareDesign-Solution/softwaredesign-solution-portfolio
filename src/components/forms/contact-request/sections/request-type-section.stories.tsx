/**
 * @file request-type-section.stories.tsx
 * @description Stories für die Auswahl der Anfrageart im Kontaktformular.
 * @module components/forms/contact-request/sections/request-type-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import { getContactRequestFormDefaultValues } from "../contact-request-form-default-values";
import RequestTypeSection from "./request-type-section";

const meta = preview.meta({
  component: RequestTypeSection,
  decorators: [withForm],
  parameters: { form: { defaultValues: getContactRequestFormDefaultValues() } },
});

/** @summary Drei Karten als Radio-Gruppe (Projekt, Workshop, Sonstiges); „Projekt“ ist vorausgewählt. */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const [projekt, workshop] = canvas.getAllByRole("radio");
    await expect(projekt).toBeChecked();
    await userEvent.click(workshop);
    await expect(workshop).toBeChecked();
  },
});
