/**
 * @file page.tsx
 * @description Startseite: One-Pager aus Hero-, Leistungen-, Workshops-, Über-mich-
 * und Kontakt-Sektion.
 * @module app/page
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { Metadata } from "next";

import { getWorkshops } from "@/app/actions/get-workshops";
import JsonLd from "@/components/json-ld";
import KontaktBand from "@/components/kontakt-band";
import { baseOpenGraph, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/site";
import { buildSiteGraph } from "@/lib/structured-data";

import HeroSection from "./_components/sections/hero-section";
import LeistungenSection from "./_components/sections/leistungen-section";
import UeberMichSection from "./_components/sections/ueber-mich-section";
import WorkshopsSection from "./_components/sections/workshops-section";

// Immer dynamisch rendern, da die Workshop-Liste live aus der DB kommt (kein Static Caching)
export const dynamic = "force-dynamic";

// Titel und Beschreibung kommen aus dem Root-Layout; hier kanonische URL und og:url der Startseite
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...baseOpenGraph, title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, url: "/" },
};

/**
 * Startseite: lädt die Workshops einmal und reicht sie an Hero (nächste Termine,
 * Anzahl) und Workshop-Liste weiter.
 *
 * @returns Die Startseite
 */
export default async function Home() {

  const workshops = await getWorkshops();

  return (
    <article>

      {/* Strukturierte Daten: Person, Organisation und Website */}
      <JsonLd data={buildSiteGraph()} />

      <HeroSection workshops={workshops} />

      <LeistungenSection />

      <WorkshopsSection workshops={workshops} />

      <UeberMichSection />

      <KontaktBand
        id="kontakt"
        text="Ob Projektanfrage, Workshop oder Feedback — ich freue mich auf Ihre Nachricht."
        ctaText="Jetzt Kontakt aufnehmen"
      />

    </article>
  );
}
