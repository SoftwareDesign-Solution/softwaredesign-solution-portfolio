/**
 * @file extras-section.stories.tsx
 * @description Stories für den Abschnitt „Weiteres“: Anmerkungen und optionaler Gutscheincode.
 * @module components/forms/shared/sections/extras-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { withForm } from "../../../../../.storybook/with-form";
import ExtrasSection from "./extras-section";

const meta = preview.meta({
  component: ExtrasSection,
  args: { num: "07" },
  decorators: [withForm],
});

/** @summary Nur das Anmerkungsfeld, wie in der Angebotsanfrage. */
export const Default = meta.story({});

/**
 * @summary Buchungsformular mit Gutscheincode: „Einlösen“ ruft `onRedeemVoucher` auf und zeigt
 * die Erfolgsmeldung an.
 */
export const VoucherValid = meta.story({
  args: {
    showVoucherCode: true,
    onRedeemVoucher: fn(async () => ({ valid: true, message: "Gutschein eingelöst: 10 % Rabatt" })),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("z.B. CODE2026"), "CODE2027");
    await userEvent.click(canvas.getByRole("button", { name: "Einlösen" }));
    await expect(args.onRedeemVoucher).toHaveBeenCalledWith("CODE2027");
    await expect(await canvas.findByText("Gutschein eingelöst: 10 % Rabatt")).toBeVisible();
  },
});

/** @summary Ungültiger Gutscheincode: Fehlermeldung unter dem Feld. */
export const VoucherInvalid = meta.story({
  args: {
    showVoucherCode: true,
    onRedeemVoucher: fn(async () => ({ valid: false, message: "Dieser Gutscheincode ist ungültig oder abgelaufen." })),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("z.B. CODE2026"), "FALSCH");
    await userEvent.click(canvas.getByRole("button", { name: "Einlösen" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("ungültig");
  },
});

/** @summary Ohne Eingabe ist „Einlösen“ deaktiviert. */
export const VoucherEmpty = meta.story({
  tags: ["!manifest"],
  args: { showVoucherCode: true, onRedeemVoucher: fn() },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Einlösen" })).toBeDisabled();
  },
});
