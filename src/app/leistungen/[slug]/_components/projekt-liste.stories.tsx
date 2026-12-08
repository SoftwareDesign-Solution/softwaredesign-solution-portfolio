/**
 * @file projekt-liste.stories.tsx
 * @description Stories für die Liste der Referenzprojekte zu einer Leistung.
 * @module app/leistungen/[slug]/_components/projekt-liste.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import ProjektListe from "./projekt-liste";

const meta = preview.meta({
  component: ProjektListe,
  args: { leistung: "webentwicklung" },
});

/** @summary Projekte aus `data/referenzen.ts` zur Leistung; Projekte mit Detailseite sind verlinkt. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem").length).toBeGreaterThan(0);
  },
});

/** @summary SAP-Business-One-Entwicklung. */
export const SapBusinessOne = meta.story({ args: { leistung: "sap-business-one-entwicklung" } });
