/**
 * @file send-contact-request.ts
 * @description Storybook-Mock der Server Action `sendContactRequest`: ersetzt das Original vollständig,
 * damit Stories ohne Datenbank, Turnstile-Prüfung und E-Mail-Versand laufen. Registriert in
 * `.storybook/preview.tsx` über `sb.mock`; Stories ändern das Ergebnis mit `mocked(sendContactRequest)`.
 * @module app/actions/__mocks__/send-contact-request
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { fn } from "storybook/test";

import type { SendContactRequestResult } from "../send-contact-request";

/** Meldet die Kontaktanfrage als erfolgreich versendet. */
export const sendContactRequest = fn(async (): Promise<SendContactRequestResult> => ({ success: true })).mockName(
  "sendContactRequest",
);
