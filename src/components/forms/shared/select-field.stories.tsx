/**
 * @file select-field.stories.tsx
 * @description Stories für das native Auswahlfeld (`<select>`).
 * @module components/forms/shared/select-field.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../.storybook/preview";
import SelectField from "./select-field";

const meta = preview.meta({
  component: SelectField,
  args: {
    "aria-label": "Anrede",
    options: [
      { value: "", label: "Bitte wählen" },
      { value: "Frau", label: "Frau" },
      { value: "Herr", label: "Herr" },
      { value: "Divers", label: "Divers" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
});

/**
 * @summary Natives `<select>` mit Optionen aus `options`. Für ein gestaltetes Dropdown mit
 * Tastatursteuerung gibt es `Select`.
 */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: "Anrede" });
    await userEvent.selectOptions(select, "Herr");
    await expect(select).toHaveValue("Herr");
  },
});

/** @summary Mit vorausgewähltem Wert. */
export const Selected = meta.story({
  args: { defaultValue: "Frau" },
});
