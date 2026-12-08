/**
 * @file request-submit-section.stories.tsx
 * @description Stories für Datenschutz-Zustimmung, Sicherheitsabfrage und Absenden im Kontaktformular.
 * @module components/forms/contact-request/sections/request-submit-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import { getContactRequestFormDefaultValues } from "../contact-request-form-default-values";
import RequestSubmitSection from "./request-submit-section";

const meta = preview.meta({
  component: RequestSubmitSection,
  args: { turnstileRef: { current: null } },
  decorators: [withForm],
  parameters: { form: { defaultValues: getContactRequestFormDefaultValues() } },
});

/**
 * @summary Quelle („Wie sind Sie auf mich aufmerksam geworden?“), Zustimmung, Turnstile (in
 * Storybook gemockt) und Absende-Button mit Text je Anfrageart.
 */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Sicherheitsabfrage bestätigen/ }));
    await expect(canvas.getByRole("button", { name: /Sicherheitsabfrage gelöst/ })).toBeVisible();
  },
});

/** @summary Zustimmung fehlt. */
export const ErrorState = meta.story({
  name: "Error",
  parameters: { form: { errors: { acceptDataProcessing: "Bitte stimmen Sie der Datenverarbeitung zu." } } },
});
