/**
 * @file create-notification-signup.ts
 * @description Storybook-Mock der Server Action `createNotificationSignup`: ersetzt das Original vollständig,
 * damit Stories ohne Datenbank, Turnstile-Prüfung und E-Mail-Versand laufen. Registriert in
 * `.storybook/preview.tsx` über `sb.mock`; Stories ändern das Ergebnis mit `mocked(createNotificationSignup)`.
 * @module app/actions/__mocks__/create-notification-signup
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { fn } from "storybook/test";

import type { CreateNotificationSignupResult } from "../create-notification-signup";

/** Legt scheinbar eine Termin-Benachrichtigung an und meldet die Opt-In-E-Mail als versendet. */
export const createNotificationSignup = fn(
  async (): Promise<CreateNotificationSignupResult> => ({
    notificationSignupId: "a1b2c3d4-0000-4000-8000-000000000003",
    confirmationEmailSent: true,
  }),
).mockName("createNotificationSignup");
