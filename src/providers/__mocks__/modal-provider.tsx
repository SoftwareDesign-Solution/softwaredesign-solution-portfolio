/**
 * @file modal-provider.tsx
 * @description Storybook-Mock des ModalProviders: ersetzt das Original vollständig, damit
 * Stories nicht die Formular-Modals mit Server Actions, Datenbank und Turnstile laden.
 * Wird in `.storybook/preview.tsx` über `sb.mock` registriert.
 * @module providers/__mocks__/modal-provider
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { ReactNode } from "react";

import { fn } from "storybook/test";

/** Gemockter Hook; Stories setzen den Rückgabewert mit `mocked(useModal).mockReturnValue(...)`. */
export const useModal = fn().mockName("useModal");

/**
 * Gibt nur die Kinder aus – die echten Modals werden in Stories nicht gebraucht.
 *
 * @param props - Enthält `children`
 * @returns Die Kinder ohne Modal-Kontext
 */
export default function ModalProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
