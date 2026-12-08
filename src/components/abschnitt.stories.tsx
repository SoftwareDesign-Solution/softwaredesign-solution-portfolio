/**
 * @file abschnitt.stories.tsx
 * @description Stories für den Inhaltsabschnitt mit Kicker, Überschrift und Beschreibung.
 * @module components/abschnitt.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../.storybook/preview";
import Abschnitt from "./abschnitt";

const meta = preview.meta({
  component: Abschnitt,
  args: {
    id: "technologien",
    kicker: "Technologien",
    titel: "Womit ich arbeite.",
    children: (
      <p className="text-[15px] text-foreground">Inhalt des Abschnitts, z. B. eine Liste von Technologien.</p>
    ),
  },
});

/**
 * @summary Abschnitt einer Detailseite (Leistungen, Referenzen); die Überschrift beschriftet die
 * `<section>` und `id` dient als Sprungziel.
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Womit ich arbeite." })).toHaveAttribute("id", "technologien");
  },
});

/** @summary Mit Beschreibung unter der Überschrift. */
export const WithBeschreibung = meta.story({
  args: { beschreibung: "Die Werkzeuge, die ich in Projekten dieser Art regelmäßig einsetze." },
});
