/**
 * @file hinweise.ts
 * @description Beispiel-Hinweise für die Stories der Hinweisleiste. Ersetzen in Storybook
 * die Umgebungsvariablen HINWEIS_TITEL, HINWEIS_TEXT, HINWEIS_LINK und HINWEIS_LINK_TEXT.
 * @module .storybook/fixtures/hinweise
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { Hinweis } from "@/lib/hinweis";

/** Vollständiger Hinweis mit Zusatztext und Link, wie für neue Workshop-Termine. */
export const HINWEIS_TERMINE: Hinweis = {
  titel: "Workshop-Termine für das erste Halbjahr 2027 sind online",
  text: "React, Vue.js, Next.js, Nuxt und mehr.",
  linkHref: "/#workshops",
  linkText: "Termine ansehen",
};

/** Nur der Titel, ohne Zusatztext und Link. */
export const HINWEIS_NUR_TITEL: Hinweis = {
  titel: "Vom 22.12. bis 6.1. bin ich im Urlaub – Anfragen beantworte ich danach",
  linkText: "Mehr erfahren",
};
