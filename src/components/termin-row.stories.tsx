/**
 * @file termin-row.stories.tsx
 * @description Stories für die Terminzeile mit Datum und Status.
 * @module components/termin-row.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import type { Termin } from "@/types/termin";

import preview from "../../.storybook/preview";
import TerminRow from "./termin-row";

const TERMIN: Termin = {
  id: 1,
  workshop_id: 1,
  datumVon: "2027-05-11",
  datumBis: "2027-05-13",
  format: "Remote",
  status: "verfuegbar",
  active: true,
};

const meta = preview.meta({
  component: TerminRow,
  args: { termin: TERMIN },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
});

/** @summary Verfügbarer Termin (grün), z. B. in der Workshop-Karte. */
export const Verfuegbar = meta.story({
  name: "Verfügbar",
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Verfügbar")).toBeVisible();
  },
});

/** @summary Nur noch Restplätze (orange). */
export const Restplaetze = meta.story({
  name: "Restplätze",
  args: { termin: { ...TERMIN, status: "restplaetze" } },
});

/** @summary Ausgebucht: abgeblendet. */
export const Ausgebucht = meta.story({
  args: { termin: { ...TERMIN, status: "ausgebucht" } },
});
