/**
 * @file request-description-section.stories.tsx
 * @description Stories für das Beschreibungsfeld im Kontaktformular.
 * @module components/forms/contact-request/sections/request-description-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import { getContactRequestFormDefaultValues } from "../contact-request-form-default-values";
import RequestDescriptionSection from "./request-description-section";

const meta = preview.meta({
  component: RequestDescriptionSection,
  decorators: [withForm],
  parameters: { form: { defaultValues: getContactRequestFormDefaultValues() } },
});

/** @summary Freitext zum Anliegen; Hinweise passen sich der gewählten Anfrageart an. */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const feld = canvas.getByRole("textbox", { name: "Beschreibung Ihres Anliegens" });
    await userEvent.type(feld, "Wir planen eine Webapp für unser Lager.");
    await expect(feld).toHaveValue("Wir planen eine Webapp für unser Lager.");
  },
});

/** @summary Anfrageart „Workshop“. */
export const Workshop = meta.story({
  parameters: { form: { defaultValues: { anfrageArt: "workshop" } } },
});
