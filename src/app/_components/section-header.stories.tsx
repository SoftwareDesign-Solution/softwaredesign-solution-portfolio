/**
 * @file section-header.stories.tsx
 * @description Stories für die große Abschnitts-Überschrift der Startseite.
 * @module app/_components/section-header.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import SectionHeader from "./section-header";

const meta = preview.meta({
  component: SectionHeader,
  args: { title: "Workshops", children: "Wissen mit Praxisbezug." },
});

/** @summary Kleine Überzeile und große H2, z. B. für „Leistungen“ oder „Über mich“ auf der Startseite. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toHaveTextContent("Wissen mit Praxisbezug.");
  },
});

/** @summary Mit Aktion rechts, z. B. einem Link zum Inhouse-Angebot. */
export const WithAction = meta.story({
  args: {
    action: (
      <a href="/anfrage" className="text-sm font-semibold text-accent">
        Inhouse-Angebot anfordern <span aria-hidden="true">→</span>
      </a>
    ),
  },
});
