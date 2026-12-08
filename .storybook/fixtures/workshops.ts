/**
 * @file workshops.ts
 * @description Beispiel-Workshops für Stories (Startseite, Workshop-Liste, Detailseite).
 * Titel und Slugs angelehnt an die Seeds; Termine liegen in der Zukunft, damit Status und
 * „nächster Termin“ stabil bleiben.
 * @module .storybook/fixtures/workshops
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { Termin } from "@/types/termin";
import type { Workshop } from "@/types/workshop";

/**
 * Erzeugt einen Termin für einen Workshop.
 *
 * @param id - Termin-ID
 * @param workshopId - ID des Workshops
 * @param datumVon - Startdatum (ISO)
 * @param datumBis - Enddatum (ISO)
 * @param status - Buchungsstatus
 * @returns Den Termin
 */
function termin(id: number, workshopId: number, datumVon: string, datumBis: string, status: Termin["status"]): Termin {
  return { id, workshop_id: workshopId, datumVon, datumBis, format: "Remote", status, active: true };
}

/** Storybook-Workshop mit allen Feldern der Detailseite. */
export const STORYBOOK_WORKSHOP: Workshop = {
  id: 1,
  slug: "storybook",
  titel: "Storybook",
  tag: "Frontend",
  kurzbeschreibung:
    "In 3 Tagen React-Komponenten mit Storybook 11 entwickeln, dokumentieren, automatisiert testen und mit KI-Coding-Agenten weiterentwickeln",
  beschreibung:
    "<p>In diesem <strong>Storybook Workshop</strong> lernst du, React-Komponenten isoliert zu entwickeln, zu dokumentieren und automatisiert zu testen.</p><p>Ein durchgängiges Schulungsprojekt, Live-Coding und Übungen sorgen für den Praxisbezug.</p>",
  dauer: 3,
  format: "Remote oder Inhouse",
  sprache: "Deutsch",
  preis: 1490,
  zielgruppe: [
    "Du entwickelst Front-End-Anwendungen mit React und möchtest Komponenten isoliert entwickeln",
    "Du arbeitest in einem Design-System-Team",
  ],
  voraussetzungen: ["Sichere Kenntnisse in TypeScript", "Praktische Erfahrung mit React"],
  lernziele: [
    "Storybook 11 in einem React-Projekt mit TypeScript und Vite einrichten",
    "Komponentenvarianten mit typisierten Stories, Args und Controls abbilden",
    "Interaktionen und Barrierefreiheit automatisiert testen",
    "Komponenten mit Coding-Agenten über die Storybook-Skills weiterentwickeln",
  ],
  agenda: [
    {
      titel: "Setup, Stories und Dokumentation",
      inhalte: [
        "Storybook 11 in den Entwicklungsprozess einordnen",
        "Storybook in einem React-Projekt mit TypeScript und Vite einrichten",
        "Typisierte Stories mit CSF Factories erstellen",
      ],
    },
    {
      titel: "Komponententests, Barrierefreiheit und CI/CD",
      inhalte: ["Interaktionen mit play-Funktionen testen", "Accessibility-Checks auswerten", "Storybook in CI/CD integrieren"],
    },
    {
      titel: "Komponenten mit KI weiterentwickeln und prüfen",
      inhalte: ["Claude Code über die Storybook-Skills einbinden", "Stories und Tests vom Agenten ergänzen lassen"],
    },
  ],
  trainer: {
    id: "1",
    name: "Manuel Kübler",
    titel: "Freelance Full-Stack-Entwickler & IT-Trainer",
    bio: "Über 12 Jahre Projekterfahrung mit React, Vue.js, Angular, Laravel und .NET.\nSchult Teams in Softwarefirmen und an Hochschulen.",
    foto: "",
  },
  termine: [
    termin(11, 1, "2027-05-11", "2027-05-13", "verfuegbar"),
    termin(12, 1, "2027-06-08", "2027-06-10", "restplaetze"),
  ],
  active: true,
};

/** Mehrere Workshops mit verschiedenen Tags, Terminen und Preisen für Listen und Filter. */
export const WORKSHOPS: Workshop[] = [
  STORYBOOK_WORKSHOP,
  {
    id: 2,
    slug: "react-basics",
    titel: "React Grundlagen",
    tag: "Frontend",
    kurzbeschreibung: "In 3 Tagen von den Grundlagen zur ersten eigenen React-Anwendung",
    dauer: 3,
    preis: 1490,
    termine: [termin(21, 2, "2027-04-13", "2027-04-15", "restplaetze")],
    active: true,
  },
  {
    id: 3,
    slug: "vue-basics",
    titel: "Vue.js 3 Grundlagen",
    tag: "Frontend",
    kurzbeschreibung: "In 3 Tagen zur ersten Anwendung mit Vue.js 3 und der Composition API",
    dauer: 3,
    preis: 1490,
    termine: [termin(31, 3, "2027-03-02", "2027-03-04", "ausgebucht"), termin(32, 3, "2027-09-07", "2027-09-09", "verfuegbar")],
    active: true,
  },
  {
    id: 4,
    slug: "laravel",
    titel: "Laravel Workshop",
    tag: "Backend",
    kurzbeschreibung: "In 5 Tagen zur vollständigen Webanwendung mit Laravel",
    dauer: 5,
    preis: 1990,
    termine: [],
    active: true,
  },
  {
    id: 5,
    slug: "aspnet-core-basics",
    titel: "ASP.NET Core Grundkurs",
    tag: "Backend",
    kurzbeschreibung: "In 4 Tagen Web-APIs und Anwendungen mit ASP.NET Core entwickeln",
    dauer: 4,
    termine: [termin(51, 5, "2027-02-16", "2027-02-19", "verfuegbar")],
    active: true,
  },
];
