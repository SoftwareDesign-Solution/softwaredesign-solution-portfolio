/**
 * @file pfeil-icon.stories.tsx
 * @description Story für das Pfeil-Icon in Links und Buttons.
 * @module components/pfeil-icon.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../.storybook/preview";
import PfeilIcon from "./pfeil-icon";

const meta = preview.meta({
  component: PfeilIcon,
});

/** @summary Dekorativer Pfeil nach rechts (aria-hidden); übernimmt die Textfarbe (`currentColor`). */
export const Default = meta.story({});

/** @summary Hinter einem Link-Text, wie im Kontakt-Band und in Projekt-Listen. */
export const InLink = meta.story({
  render: () => (
    <a href="/anfrage" className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
      Projekt anfragen
      <PfeilIcon />
    </a>
  ),
});
