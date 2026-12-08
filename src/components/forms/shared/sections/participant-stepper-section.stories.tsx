/**
 * @file participant-stepper-section.stories.tsx
 * @description Stories für die Auswahl der Teilnehmerzahl mit +/- Buttons (1–20).
 * @module components/forms/shared/sections/participant-stepper-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import ParticipantStepperSection from "./participant-stepper-section";

const meta = preview.meta({
  component: ParticipantStepperSection,
  args: { num: "02" },
  decorators: [withForm],
  parameters: { form: { defaultValues: { teilnehmerzahl: 1 } } },
});

/** @summary Teilnehmerzahl im Buchungsformular; „+“ und „−“ ändern den Wert in Einerschritten. */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const plus = canvas.getByRole("button", { name: "Teilnehmerzahl erhöhen" });
    await userEvent.click(plus);
    await userEvent.click(plus);
    await expect(canvas.getByRole("spinbutton")).toHaveValue(3);
    await userEvent.click(canvas.getByRole("button", { name: "Teilnehmerzahl verringern" }));
    await expect(canvas.getByRole("spinbutton")).toHaveValue(2);
  },
});

/** @summary Untergrenze: Bei 1 bleibt der Wert auch nach „−“ bei 1. */
export const Minimum = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Teilnehmerzahl verringern" }));
    await expect(canvas.getByRole("spinbutton")).toHaveValue(1);
  },
});

/** @summary Obergrenze: Bei 20 bleibt der Wert auch nach „+“ bei 20; größere Gruppen fragen Inhouse an. */
export const Maximum = meta.story({
  parameters: { form: { defaultValues: { teilnehmerzahl: 20 } } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Teilnehmerzahl erhöhen" }));
    await expect(canvas.getByRole("spinbutton")).toHaveValue(20);
  },
});

/** @summary Validierungsfehler bei einer ungültigen Eingabe. */
export const ErrorState = meta.story({
  name: "Error",
  parameters: {
    form: {
      defaultValues: { teilnehmerzahl: 1 },
      errors: { teilnehmerzahl: "Bitte geben Sie 1 bis 20 Teilnehmer an." },
    },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Bitte geben Sie 1 bis 20 Teilnehmer an.")).toBeVisible();
  },
});
