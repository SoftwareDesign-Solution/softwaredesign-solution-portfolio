/**
 * @file workshop-card.stories.tsx
 * @description Stories für die Workshop-Karte der Startseite: mit Terminen, ohne Termine,
 * mit Tag und ohne Preis.
 * @module app/_components/sections/workshop-card/workshop-card.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn, mocked } from "storybook/test";

import type { Workshop } from "@/types/workshop";

import { useModal } from "@/providers/modal-provider";

import preview from "../../../../../.storybook/preview";
import WorkshopCard from "./workshop-card";

// Beispiel-Workshop, angelehnt an die echten Seed-Daten
const WORKSHOP: Workshop = {
  id: 1,
  slug: "storybook",
  titel: "Storybook",
  kurzbeschreibung:
    "In 3 Tagen React-Komponenten mit Storybook 11 entwickeln, dokumentieren, automatisiert testen und mit KI-Coding-Agenten weiterentwickeln",
  dauer: 3,
  sprache: "Deutsch",
  preis: 1490,
  lernziele: [
    "Storybook 11 in einem React-Projekt mit TypeScript und Vite einrichten",
    "Komponentenvarianten mit typisierten Stories, Args und Controls abbilden",
    "Komponenten mit Coding-Agenten über die Storybook-Skills weiterentwickeln und prüfen",
  ],
  termine: [
    { id: 1, workshop_id: 1, datumVon: "2027-05-11", datumBis: "2027-05-13", format: "Remote", status: "verfuegbar", active: true },
    { id: 2, workshop_id: 1, datumVon: "2027-06-08", datumBis: "2027-06-10", format: "Remote", status: "restplaetze", active: true },
  ],
  active: true,
};

// Gemockte Modal-Aktionen; Storybook setzt die Aufrufe vor jeder Story zurück
const modalActions = {
  openBookingModal: fn(),
  openNotificationSignupModal: fn(),
  openQuoteRequestModal: fn(),
  showActionStatus: fn(),
};

const meta = preview.meta({
  component: WorkshopCard,
  args: { workshop: WORKSHOP, position: 1, total: 6 },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  // Die Karte öffnet Modals über den globalen ModalProvider; in Storybook ist useModal gemockt
  beforeEach() {
    mocked(useModal).mockReturnValue(modalActions);
  },
});

/**
 * @summary Karte in der Workshop-Übersicht mit Nummerierung, Dauer, Sprache, Lernzielen,
 * nächsten Terminen und Preis; die ganze Karte verlinkt auf die Detailseite.
 */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("link", { name: "Details zum Workshop „Storybook“" })).toHaveAttribute(
      "href",
      "/workshops/storybook",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Angebot anfordern" }));
    await expect(modalActions.openQuoteRequestModal).toHaveBeenCalledWith(WORKSHOP);
  },
});

/** @summary Mit hervorgehobenem Tag oben rechts, z. B. „Neu“. */
export const WithTag = meta.story({
  args: { workshop: { ...WORKSHOP, tag: "Neu" } },
});

/** @summary Ohne geplante Termine: Interessierte können sich für neue Termine vormerken lassen. */
export const NoTermine = meta.story({
  args: { workshop: { ...WORKSHOP, termine: [] } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Bei neuen Terminen benachrichtigen" }));
    await expect(modalActions.openNotificationSignupModal).toHaveBeenCalledOnce();
  },
});

/** @summary Ohne Preis (`preis` leer): „Preis auf Anfrage“. */
export const PriceOnRequest = meta.story({
  args: { workshop: { ...WORKSHOP, preis: undefined } },
});

/** @summary Einzelne Karte ohne Nummerierung, z. B. außerhalb der Übersicht. */
export const WithoutNumbering = meta.story({
  args: { position: undefined, total: undefined },
});
