/**
 * @file stat-item.stories.tsx
 * @description Stories für eine Kennzahl (Begriff und Wert) in den Eckdaten der Workshop-Seite.
 * @module app/workshops/[slug]/_components/stat-item.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../../.storybook/preview";
import StatItem from "./stat-item";

const meta = preview.meta({
  component: StatItem,
  args: { label: "Dauer", value: "3 Tage" },
  // StatItem rendert <dt>/<dd> und braucht deshalb eine umgebende <dl>
  decorators: [
    (Story) => (
      <dl className="inline-grid overflow-hidden rounded-xl border border-border">
        <Story />
      </dl>
    ),
  ],
});

/** @summary Eckdatum mit Bezeichnung und Wert, z. B. „Dauer: 3 Tage“. */
export const Default = meta.story({});

/** @summary Ohne Wert: Gedankenstrich als Platzhalter. */
export const WithoutValue = meta.story({
  args: { label: "Format", value: undefined },
});
