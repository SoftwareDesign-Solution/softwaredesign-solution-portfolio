/**
 * @file select.stories.tsx
 * @description Stories für das gestaltete Dropdown `Select` (Listbox-Muster mit Tastatursteuerung).
 * @module components/forms/shared/select.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn } from "storybook/test";

import preview from "../../../../.storybook/preview";
import { Select } from "./select";

const meta = preview.meta({
  component: Select,
  args: {
    label: "Anrede",
    value: null,
    onChange: fn(),
    options: [
      { value: "Frau", label: "Frau" },
      { value: "Herr", label: "Herr" },
      { value: "Divers", label: "Divers" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs pb-40">
        <Story />
      </div>
    ),
  ],
});

/**
 * @summary Geschlossen mit Platzhalter „Bitte wählen“. Kontrolliert über `value`/`onChange`,
 * passt direkt zu react-hook-form (`Controller`).
 */
export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Anrede" }));
    await userEvent.click(canvas.getByRole("option", { name: "Herr" }));
    await expect(args.onChange).toHaveBeenCalledWith("Herr");
  },
});

/** @summary Mit gewähltem Wert. */
export const Selected = meta.story({
  args: { value: "Frau" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Frau");
  },
});

/** @summary Bedienung per Tastatur: Pfeil runter öffnet, Pfeiltasten wählen, Enter übernimmt. */
export const Keyboard = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    canvas.getByRole("combobox").focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("listbox")).toBeVisible();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(args.onChange).toHaveBeenCalledWith("Herr");
  },
});

/** @summary Einzelne Option gesperrt (`disabled`); sie ist sichtbar, aber nicht wählbar. */
export const DisabledOption = meta.story({
  args: {
    options: [
      { value: "remote", label: "Remote" },
      { value: "inhouse", label: "Inhouse (ausgebucht)", disabled: true },
    ],
    label: "Format",
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Format" }));
    await expect(canvas.getByRole("option", { name: "Inhouse (ausgebucht)" })).toHaveAttribute("aria-disabled", "true");
    await expect(args.onChange).not.toHaveBeenCalled();
  },
});

/** @summary Validierungsfehler: roter Rahmen über `error`. */
export const ErrorState = meta.story({
  name: "Error",
  args: { error: true },
});

/** @summary Ganz deaktiviert. */
export const Disabled = meta.story({
  args: { disabled: true, value: "Frau" },
});
