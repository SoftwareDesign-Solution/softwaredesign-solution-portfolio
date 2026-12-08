/**
 * @file consent-section.stories.tsx
 * @description Stories für die Einwilligungs-Checkbox (AGB, Datenschutz) am Formularende.
 * @module components/forms/shared/sections/consent-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import ConsentSection from "./consent-section";

const meta = preview.meta({
  component: ConsentSection,
  args: {
    children: (
      <>
        Ich bestätige die{" "}
        <a href="/agb" className="text-accent no-underline">
          AGB
        </a>{" "}
        und bin mit der Verarbeitung meiner Daten gemäß{" "}
        <a href="/datenschutz" className="text-accent no-underline">
          Datenschutzerklärung
        </a>{" "}
        einverstanden. *
      </>
    ),
  },
  decorators: [withForm],
  parameters: { form: { defaultValues: { consent: false } } },
});

/** @summary Pflicht-Checkbox mit frei gestaltbarem Text (`children`), z. B. mit Links zu AGB und Datenschutz. */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox");
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
  },
});

/** @summary Bereits bestätigt. */
export const Checked = meta.story({
  parameters: { form: { defaultValues: { consent: true } } },
});
