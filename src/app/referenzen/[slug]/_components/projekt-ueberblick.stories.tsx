/**
 * @file projekt-ueberblick.stories.tsx
 * @description Stories für den Projekt-Überblick mit Funktionsliste.
 * @module app/referenzen/[slug]/_components/projekt-ueberblick.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../../.storybook/preview";
import ProjektUeberblick from "./projekt-ueberblick";

const meta = preview.meta({
  component: ProjektUeberblick,
  args: {
    ueberblick: {
      titel: "Eine App, drei Frameworks.",
      absaetze: [
        "Der Travel Planner ist die gemeinsame Demo-Anwendung der Frontend-Workshops.",
        "Jede Variante setzt dieselben Funktionen um, damit sich die Frameworks direkt vergleichen lassen.",
      ],
      funktionen: ["Reisen anlegen und planen", "Tagesprogramm mit Stopps", "Kartenansicht"],
    },
  },
});

/** @summary Überblick mit Kicker „Projekt“, Absätzen und Funktionen. */
export const Default = meta.story({});

/** @summary Ohne Funktionsliste. */
export const WithoutFunktionen = meta.story({
  args: { ueberblick: { titel: "Kurz erklärt.", absaetze: ["Ein Absatz Überblick."] } },
});
