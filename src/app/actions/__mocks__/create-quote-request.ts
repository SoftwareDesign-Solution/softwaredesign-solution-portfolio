/**
 * @file create-quote-request.ts
 * @description Storybook-Mock der Server Action `createQuoteRequest`: ersetzt das Original vollständig,
 * damit Stories ohne Datenbank, Turnstile-Prüfung und E-Mail-Versand laufen. Registriert in
 * `.storybook/preview.tsx` über `sb.mock`; Stories ändern das Ergebnis mit `mocked(createQuoteRequest)`.
 * @module app/actions/__mocks__/create-quote-request
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { fn } from "storybook/test";

import type { CreateQuoteRequestResult } from "../create-quote-request";

/** Legt scheinbar eine Angebotsanfrage an und meldet die Opt-In-E-Mail als versendet. */
export const createQuoteRequest = fn(
  async (): Promise<CreateQuoteRequestResult> => ({ quoteRequestId: "a1b2c3d4-0000-4000-8000-000000000002", confirmationEmailSent: true }),
).mockName("createQuoteRequest");
