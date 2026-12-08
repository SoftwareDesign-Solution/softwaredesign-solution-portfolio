/**
 * @file booking-form.stories.tsx
 * @description Stories für das komplette Buchungsformular (Server Action und Turnstile gemockt).
 * @module components/forms/booking/booking-form.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn } from "storybook/test";

import { createBooking } from "@/app/actions/create-booking";

import { STORYBOOK_WORKSHOP } from "../../../../.storybook/fixtures/workshops";
import preview from "../../../../.storybook/preview";
import BookingForm from "./booking-form";

const meta = preview.meta({
  component: BookingForm,
  args: { workshop: STORYBOOK_WORKSHOP, onClose: fn(), onSuccess: fn(), onError: fn() },
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
});

/**
 * @summary Buchungsformular mit allen Abschnitten (Termin, Teilnehmer, Firma, Ansprechpartner,
 * Rechnung, Weiteres, Zusammenfassung). `createBooking` und Turnstile sind in Storybook gemockt.
 */
export const Default = meta.story({});

/** @summary Absenden ohne Pflichtangaben: Validierungsfehler, keine Buchung. */
export const ValidationErrors = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole("checkbox").at(-1)!);
    await userEvent.click(canvas.getByRole("button", { name: /Sicherheitsabfrage bestätigen/ }));
    await userEvent.click(canvas.getByRole("button", { name: "Verbindlich buchen" }));
    await expect((await canvas.findAllByRole("alert")).length).toBeGreaterThan(0);
    await expect(createBooking).not.toHaveBeenCalled();
  },
});

/** @summary Gültiger Gutschein „CODE2027“: Rabatt erscheint in der Zusammenfassung. */
export const WithVoucher = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("z.B. CODE2026"), "CODE2027");
    await userEvent.click(canvas.getByRole("button", { name: "Einlösen" }));
    await expect(await canvas.findByText(/Gutschein angewendet/)).toBeVisible();
  },
});
