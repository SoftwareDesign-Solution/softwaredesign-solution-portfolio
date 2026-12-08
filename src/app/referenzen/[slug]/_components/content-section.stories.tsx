/**
 * @file content-section.stories.tsx
 * @description Stories für einen Textabschnitt einer Projektseite (Absätze und Aufzählung).
 * @module app/referenzen/[slug]/_components/content-section.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../../.storybook/preview";
import ContentSection from "./content-section";

const meta = preview.meta({
  component: ContentSection,
  args: {
    id: "ausgangslage",
    abschnitt: {
      titel: "Ausgangslage",
      absaetze: [
        "Die bisherige Webseite war statisch und Workshops mussten per E-Mail angefragt werden.",
        "Ziel war eine Plattform, über die Interessierte Termine sehen, buchen und Angebote anfordern können.",
      ],
      aufzaehlung: ["Online-Buchung mit Double-Opt-In", "Angebotsanfragen mit Themenauswahl", "Benachrichtigung bei neuen Terminen"],
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
});

/** @summary Abschnitt mit Überschrift, Absätzen und Aufzählung. */
export const Default = meta.story({});

/** @summary Nur Absätze, ohne Aufzählung. */
export const OnlyText = meta.story({
  args: { abschnitt: { titel: "Ergebnis", absaetze: ["Die Plattform ist seit Herbst live."] } },
});
