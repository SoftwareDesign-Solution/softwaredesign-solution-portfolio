/**
 * @file section-heading.stories.tsx
 * @description Stories für die nummerierte Abschnitts-Überschrift der Formulare.
 * @module components/forms/shared/section-heading.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../.storybook/preview";
import SectionHeading from "./section-heading";

const meta = preview.meta({
  component: SectionHeading,
  args: { num: "03", title: "Firma & Adresse" },
});

/** @summary Abschnittsnummer und Titel, z. B. „03 Firma & Adresse“. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 3 })).toHaveTextContent("Firma & Adresse");
  },
});

/** @summary Mit Untertitel, z. B. die Anzahl der Teilnehmer:innen; mobil in eigener Zeile. */
export const WithSubtitle = meta.story({
  args: { num: "06", title: "Teilnehmer:innen", subtitle: "3 Personen im Workshop" },
});
