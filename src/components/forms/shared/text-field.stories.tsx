/**
 * @file text-field.stories.tsx
 * @description Stories für das einzeilige Eingabefeld der Formulare.
 * @module components/forms/shared/text-field.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../.storybook/preview";
import TextField from "./text-field";

const meta = preview.meta({
  component: TextField,
  args: { placeholder: "Vorname", "aria-label": "Vorname" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
});

/** @summary Leeres Eingabefeld mit Platzhalter; nimmt alle Attribute eines `<input>` an. */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Vorname" });
    await userEvent.type(input, "Erika");
    await expect(input).toHaveValue("Erika");
  },
});

/** @summary Ausgefüllt. */
export const Filled = meta.story({
  args: { defaultValue: "Erika" },
});

/** @summary E-Mail-Feld (`type="email"`). */
export const Email = meta.story({
  args: { type: "email", placeholder: "name@firma.de", "aria-label": "E-Mail" },
});

/** @summary Deaktiviert. */
export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "Nicht änderbar" },
});

/**
 * @summary In einem `.mobile-form`-Container unter 768 px: höher und 16 px Schrift,
 * damit iOS beim Fokus nicht hineinzoomt.
 */
export const MobileForm = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
  decorators: [
    (Story) => (
      <div className="mobile-form">
        <Story />
      </div>
    ),
  ],
});
