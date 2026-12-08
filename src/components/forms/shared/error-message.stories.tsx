/**
 * @file error-message.stories.tsx
 * @description Story für die Fehlermeldung unter Formularfeldern.
 * @module components/forms/shared/error-message.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../.storybook/preview";
import ErrorMessage from "./error-message";

const meta = preview.meta({
  component: ErrorMessage,
  args: { message: "Bitte geben Sie eine gültige E-Mail-Adresse ein." },
});

/** @summary Validierungsfehler unter einem Feld; wird mit role="alert" vorgelesen. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toHaveTextContent("Bitte geben Sie eine gültige E-Mail-Adresse ein.");
  },
});
