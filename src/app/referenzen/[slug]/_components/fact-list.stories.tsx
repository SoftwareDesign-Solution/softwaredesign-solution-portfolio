/**
 * @file fact-list.stories.tsx
 * @description Stories für die Faktenliste (Begriff/Wert) einer Projektseite.
 * @module app/referenzen/[slug]/_components/fact-list.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../../.storybook/preview";
import FactList from "./fact-list";

const meta = preview.meta({
  component: FactList,
  args: {
    fakten: [
      { label: "Zeitraum", value: "2026" },
      { label: "Rolle", value: "Konzeption & Entwicklung" },
      { label: "Frameworks", value: "Vue.js, React, Next.js" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
});

/** @summary Eckdaten eines Projekts als Begriff-Wert-Liste. */
export const Default = meta.story({});

/** @summary Einzelner Fakt. */
export const Single = meta.story({
  args: { fakten: [{ label: "Zeitraum", value: "2026" }] },
});
