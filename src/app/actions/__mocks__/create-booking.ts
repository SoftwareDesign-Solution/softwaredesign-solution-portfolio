/**
 * @file create-booking.ts
 * @description Storybook-Mock der Server Action `createBooking`: ersetzt das Original vollständig,
 * damit Stories ohne Datenbank, Turnstile-Prüfung und E-Mail-Versand laufen. Registriert in
 * `.storybook/preview.tsx` über `sb.mock`; Stories ändern das Ergebnis mit `mocked(createBooking)`.
 * @module app/actions/__mocks__/create-booking
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { fn } from "storybook/test";

import type { CreateBookingResult } from "../create-booking";

/** Legt scheinbar eine Buchung an und meldet den E-Mail-Versand als erfolgreich. */
export const createBooking = fn(
  async (): Promise<CreateBookingResult> => ({ bookingId: "a1b2c3d4-0000-4000-8000-000000000001", confirmationEmailSent: true }),
).mockName("createBooking");
