/**
 * @file workshop-zeile.stories.tsx
 * @description Stories für die kompakte Workshop-Zeile der Startseite: nächster Termin je
 * Status, keine Termine, Preis auf Anfrage und mehrere Zeilen als Liste.
 * @module app/_components/sections/workshop-zeile.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import type { Workshop } from "@/types/workshop";

import preview from "../../../../.storybook/preview";
import WorkshopZeile from "./workshop-zeile";

// Beispiel-Workshop, angelehnt an die echten Seed-Daten
const WORKSHOP: Workshop = {
  id: 1,
  slug: "storybook",
  titel: "Storybook",
  tag: "Frontend",
  kurzbeschreibung:
    "In 3 Tagen React-Komponenten mit Storybook 11 entwickeln, dokumentieren, automatisiert testen und mit KI-Coding-Agenten weiterentwickeln",
  dauer: 3,
  sprache: "Deutsch",
  preis: 1490,
  termine: [
    { id: 1, workshop_id: 1, datumVon: "2027-05-11", datumBis: "2027-05-13", format: "Remote", status: "verfuegbar", active: true },
  ],
  active: true,
};

const meta = preview.meta({
  component: WorkshopZeile,
  args: { workshop: WORKSHOP },
  // Die Zeile ist ein <li>: gleiche Liste wie im WorkshopBrowser drumherum
  decorators: [
    (Story) => (
      <ul className="m-0 max-w-5xl list-none overflow-hidden rounded-xl border border-border p-0">
        <Story />
      </ul>
    ),
  ],
});

/**
 * @summary Zeile in der Workshop-Liste der Startseite: Kategorie, Titel, Kurzbeschreibung, Dauer,
 * nächster Termin mit Status und Preis; die ganze Zeile verlinkt auf die Detailseite.
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link");
    await expect(link).toHaveAttribute("href", "/workshops/storybook");
    await expect(link).toHaveTextContent("1.490,00 €");
  },
});

/** @summary Nächster Termin hat nur noch Restplätze (orangefarbener Status). */
export const Restplaetze = meta.story({
  name: "Restplätze",
  args: {
    workshop: {
      ...WORKSHOP,
      termine: [{ ...WORKSHOP.termine![0], status: "restplaetze" }],
    },
  },
});

/**
 * @summary Erster Termin ausgebucht: Angezeigt wird der nächste Termin, der noch buchbar ist.
 */
export const FirstTerminBookedOut = meta.story({
  args: {
    workshop: {
      ...WORKSHOP,
      termine: [
        { ...WORKSHOP.termine![0], id: 1, datumVon: "2027-03-16", datumBis: "2027-03-18", status: "ausgebucht" },
        { ...WORKSHOP.termine![0], id: 2, datumVon: "2027-06-08", datumBis: "2027-06-10", status: "verfuegbar" },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link")).not.toHaveTextContent("März");
  },
});

/** @summary Keine buchbaren Termine: „In Planung“ statt Datum. */
export const InPlanung = meta.story({
  name: "In Planung",
  args: { workshop: { ...WORKSHOP, termine: [] } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("In Planung")).toBeVisible();
  },
});

/** @summary Ohne Preis: „auf Anfrage“ statt Betrag. */
export const PriceOnRequest = meta.story({
  args: { workshop: { ...WORKSHOP, preis: undefined } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("auf Anfrage")).toBeVisible();
  },
});

/** @summary Ohne Kategorie-Tag: nur der Titel. */
export const WithoutTag = meta.story({
  args: { workshop: { ...WORKSHOP, tag: undefined } },
});

/** @summary Mehrere Zeilen untereinander, wie in der Liste auf der Startseite. */
export const List = meta.story({
  render: () => (
    <>
      <WorkshopZeile workshop={WORKSHOP} />
      <WorkshopZeile
        workshop={{
          ...WORKSHOP,
          id: 2,
          slug: "react-basics",
          titel: "React Basics",
          kurzbeschreibung: "In 3 Tagen von den Grundlagen zur ersten eigenen React-Anwendung",
          termine: [{ ...WORKSHOP.termine![0], id: 3, workshop_id: 2, datumVon: "2027-04-13", datumBis: "2027-04-15", status: "restplaetze" }],
        }}
      />
      <WorkshopZeile
        workshop={{
          ...WORKSHOP,
          id: 3,
          slug: "laravel",
          titel: "Laravel",
          tag: "Backend",
          dauer: 5,
          preis: 1990,
          kurzbeschreibung: "In 5 Tagen zur vollständigen Webanwendung mit Laravel",
          termine: [],
        }}
      />
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  },
});
