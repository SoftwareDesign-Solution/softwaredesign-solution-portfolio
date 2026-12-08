/**
 * @file topics-selection-section.stories.tsx
 * @description Stories für die Themenauswahl der Angebotsanfrage (Termin nach Absprache).
 * @module components/forms/quote-request/sections/topics-selection-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import { STORYBOOK_WORKSHOP } from "../../../../../.storybook/fixtures/workshops";
import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import TopicSelectionSection from "./topics-selection-section";

const meta = preview.meta({
  component: TopicSelectionSection,
  args: { num: "02", agenda: STORYBOOK_WORKSHOP.agenda! },
  decorators: [withForm],
  parameters: { form: { defaultValues: { themenAbgewaehlt: [], wunschthemen: "" } } },
});

/**
 * @summary Agenda-Themen je Tag zum Ab- und Anwählen, aufklappbare Tage und Freitext für
 * Wunschthemen; abgewählte Themen landen in `themenAbgewaehlt`.
 */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const [erstesThema] = canvas.getAllByRole("checkbox");
    await expect(erstesThema).toBeChecked();
    await userEvent.click(erstesThema);
    await expect(erstesThema).not.toBeChecked();
  },
});
