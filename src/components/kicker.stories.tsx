/**
 * @file kicker.stories.tsx
 * @description Stories für die Überzeile (Kicker) über Überschriften.
 * @module components/kicker.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../.storybook/preview";
import Kicker from "./kicker";

const meta = preview.meta({
  component: Kicker,
  args: { children: "Leistungsumfang" },
});

/** @summary Überzeile mit Punkt über einer Abschnitts-Überschrift, auf hellem Hintergrund. */
export const Default = meta.story({});

/** @summary Helle Variante (`hell`) auf dunklem Primär-Hintergrund, z. B. im Kontakt-Band. */
export const Hell = meta.story({
  args: { hell: true },
  decorators: [
    (Story) => (
      <div className="bg-primary-950 p-6">
        <Story />
      </div>
    ),
  ],
});
