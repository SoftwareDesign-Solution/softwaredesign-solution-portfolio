/**
 * @file check-gutschein.ts
 * @description Storybook-Mock der Server Action `checkGutschein`: ersetzt das Original vollständig,
 * damit Stories ohne Datenbank, Turnstile-Prüfung und E-Mail-Versand laufen. Registriert in
 * `.storybook/preview.tsx` über `sb.mock`; Stories ändern das Ergebnis mit `mocked(checkGutschein)`.
 * @module app/actions/__mocks__/check-gutschein
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { fn } from "storybook/test";

import type { GutscheinValidierungsErgebnis } from "@/services/gutschein";

/** Akzeptiert den Code „CODE2027“ mit 10 % Rabatt, alle anderen Codes sind ungültig. */
export const checkGutschein = fn(
  async (code: string, _email: string, _workshopId: number, zwischensummeCents: number): Promise<GutscheinValidierungsErgebnis> =>
    code === "CODE2027"
      ? { gueltig: true, code, rabatt: Math.round(zwischensummeCents * 0.1), rabattLabel: "10 % Rabatt" }
      : { gueltig: false, nachricht: "Dieser Gutscheincode ist ungültig oder abgelaufen." },
).mockName("checkGutschein");
