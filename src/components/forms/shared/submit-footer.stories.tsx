/**
 * @file submit-footer.stories.tsx
 * @description Stories für die Absende-Zeile mit Hinweis und Button; aktiv erst nach Zustimmung.
 * @module components/forms/shared/submit-footer.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../.storybook/preview";
import { withForm } from "../../../../.storybook/with-form";
import SubmitFooter from "./submit-footer";

const meta = preview.meta({
  component: SubmitFooter,
  args: { hint: "Sie erhalten eine Bestätigung per E-Mail.", buttonLabel: "Anfrage senden" },
  decorators: [withForm],
  parameters: { form: { defaultValues: { consent: false } } },
});

/** @summary Ohne Zustimmung zur Datenverarbeitung ist der Button deaktiviert. */
export const WithoutConsent = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Anfrage senden" })).toBeDisabled();
  },
});

/** @summary Nach der Zustimmung (`consent`) kann abgesendet werden. */
export const Ready = meta.story({
  parameters: { form: { defaultValues: { consent: true } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Anfrage senden" })).toBeEnabled();
  },
});
