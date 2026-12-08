/**
 * @file hinweis.ts
 * @description Storybook-Mock von `lib/hinweis`: In Storybook gibt es keine `HINWEIS_*`-
 * Umgebungsvariablen. Registriert in `.storybook/preview.tsx` über `sb.mock`; jede Story
 * setzt ihren Hinweis mit `mocked(getHinweis).mockReturnValue(...)`.
 * @module lib/__mocks__/hinweis
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { fn } from "storybook/test";

import type { Hinweis } from "../hinweis";

export type { Hinweis } from "../hinweis";

/** Liefert ohne eigene Vorgabe `null`, also keinen Hinweis – wie ohne `HINWEIS_TITEL`. */
export const getHinweis = fn((): Hinweis | null => null).mockName("getHinweis");
