/**
 * @file page.tsx
 * @description Seite /referenzen/[slug]: Detailansicht eines Referenz-Projekts mit
 * Kopfbereich samt Faktenleiste, Technologien, Textabschnitten, Screenshots, optional
 * den zugehörigen Workshops und dem Kontakt-Band. Existiert nur für Projekte mit `details: true`.
 * @module app/referenzen/[slug]/page
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { Metadata } from "next";
import { notFound } from "next/navigation";

import type { Workshop } from "@/types/workshop";

import { getWorkshops } from "@/app/actions/get-workshops";
import Abschnitt from "@/components/abschnitt";
import KontaktBand from "@/components/kontakt-band";
import {
  findBenachbarteDetailProjekte,
  findReferenzProjektMitKunde,
  getReferenzProjektIdsMitBildern,
  hatDetailseite,
} from "@/data/referenzen";
import { ladeBilderFuerProjekt } from "@/lib/referenz-bilder";
import { baseOpenGraph } from "@/lib/site";

import BackLink from "./_components/back-link";
import BilderRaster from "./_components/bilder-raster";
import ContentSection from "./_components/content-section";
import FactList, { type Fakt } from "./_components/fact-list";
import ProjectHero from "./_components/project-hero";
import ProjectNav from "./_components/project-nav";
import ProjektUeberblick from "./_components/projekt-ueberblick";
import TechStack from "./_components/tech-stack";
import WorkshopKarten from "./_components/workshop-karten";

// Verknüpfte Workshops und ihre Termine kommen aus der DB: stündlich neu erzeugen
export const revalidate = 3600;

/** Props für {@link ReferenzDetailPage} und {@link generateMetadata}. */
interface ReferenzDetailPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Erzeugt zur Build-Zeit die statischen Pfade für alle Projekte mit Detailseite.
 *
 * @returns Die Liste der zu prerendernden Projekt-ids
 */
export function generateStaticParams() {
  return getReferenzProjektIdsMitBildern().map((slug) => ({ slug }));
}

/**
 * Erzeugt die Seiten-Metadaten anhand des gefundenen Projekts.
 *
 * @param props - Siehe {@link ReferenzDetailPageProps}
 * @returns Die Metadaten dieser Detailseite
 */
export async function generateMetadata({ params }: ReferenzDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treffer = findReferenzProjektMitKunde(slug);

  if (!treffer) {
    return {};
  }

  const title = `${treffer.projekt.titel} - ${process.env.APP_TITLE}`;
  const description = treffer.projekt.beschreibung;
  const url = `/referenzen/${treffer.projekt.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...baseOpenGraph, title, description, url },
  };
}

/**
 * Lädt die Workshops zu den angegebenen Slugs in deren Reihenfolge. Ein DB-Fehler
 * blendet den Abschnitt aus, statt die Seite zu zerstören.
 *
 * @param slugs - Workshop-Slugs des Projekts
 * @returns Die gefundenen, aktiven Workshops
 */
async function ladeWorkshops(slugs: string[] | undefined): Promise<Workshop[]> {
  if (!slugs || slugs.length === 0) {
    return [];
  }

  try {
    const workshops = await getWorkshops();
    return slugs
      .map((slug) => workshops.find((workshop) => workshop.slug === slug))
      .filter((workshop): workshop is Workshop => workshop !== undefined);
  } catch (error) {
    console.error("referenzen: failed to load workshops", error);
    return [];
  }
}

/**
 * Seite /referenzen/[slug]. Projekte ohne Detailseite liefern 404.
 *
 * @param props - Siehe {@link ReferenzDetailPageProps}
 * @returns Die Detailseite
 */
export default async function ReferenzDetailPage({ params }: ReferenzDetailPageProps) {
  const { slug } = await params;
  const treffer = findReferenzProjektMitKunde(slug);

  if (!treffer || !hatDetailseite(treffer.projekt)) {
    notFound();
  }

  const { kunde, projekt } = treffer;
  const [bilder, workshops] = await Promise.all([
    ladeBilderFuerProjekt(projekt),
    ladeWorkshops(projekt.workshopSlugs),
  ]);
  const { vorheriges, naechstes } = findBenachbarteDetailProjekte(projekt.slug);

  // Eigene Eckdaten des Projekts haben Vorrang vor den Standardwerten
  const fakten: Fakt[] = projekt.fakten ?? [
    { label: "Kunde", value: kunde.name },
    { label: "Branche", value: kunde.branche },
    { label: "Zeitraum", value: projekt.jahr ?? kunde.zeitraum },
    ...(projekt.rolle ? [{ label: "Rolle", value: projekt.rolle }] : []),
  ];

  // Projekte mit Workshops werben im Band für Inhouse-Schulungen, alle anderen für Projekte
  const hatWorkshops = workshops.length > 0;

  return (
    <article>

      {/* Kopfbereich, durch eine feine Linie vom Inhalt getrennt */}
      <div className="border-b border-border">
        <div className="mx-auto max-w-page px-6 pb-10 pt-10">
          <BackLink />

          {/* <ProjectHero kunde={kunde.name} titel={projekt.titel} beschreibung={projekt.beschreibung} ctaText={projekt.ctaText} /> */}
          <ProjectHero kunde={kunde.name} titel={projekt.titel} beschreibung={projekt.beschreibung} ctaText={projekt.ctaText} github={projekt.github} />

          <FactList fakten={fakten} />
        </div>
      </div>

      <div className="mx-auto max-w-page px-6 pb-18 pt-12">

        {/* Überblick mit Funktionsliste (optional) */}
        {projekt.ueberblick && (
          <div className="mb-18">
            <ProjektUeberblick ueberblick={projekt.ueberblick} />
          </div>
        )}

        {/* Technologien: gruppiert als eigener Abschnitt, sonst als Chip-Reihe */}
        {projekt.stackGruppen && projekt.stackGruppen.length > 0 ? (
          <div className="mb-18">
            <TechStack stack={projekt.stack ?? []} gruppen={projekt.stackGruppen} titel={projekt.stackTitel} />
          </div>
        ) : (
          projekt.stack && projekt.stack.length > 0 && <TechStack stack={projekt.stack} />
        )}

        {projekt.abschnitte && projekt.abschnitte.length > 0 && (
          <div className="divide-y divide-border border-t border-border">
            {projekt.abschnitte.map((abschnitt, i) => (
              <ContentSection key={abschnitt.titel} abschnitt={abschnitt} id={`abschnitt-${i}`} />
            ))}
          </div>
        )}

        {bilder.length > 0 && <BilderRaster projektId={projekt.slug} bilder={bilder} />}

        {hatWorkshops && (
          <Abschnitt
            id="workshops"
            kicker="Im Einsatz"
            titel="In diesen Workshops."
            beschreibung="Offen buchbar oder als Inhouse-Workshop für Ihr Team."
          >
            <WorkshopKarten workshops={workshops} />
          </Abschnitt>
        )}

        <ProjectNav vorheriges={vorheriges} naechstes={naechstes} />
      </div>

      {hatWorkshops ? (
        <KontaktBand
          kicker="Inhouse"
          titel="Den Workshop für Ihr Team."
          text="Remote oder bei Ihnen vor Ort, mit Ihrem Termin und den Themen, die Ihr Team braucht."
          ctaText="Inhouse-Angebot anfordern"
        />
      ) : (
        <KontaktBand ctaText="Projekt anfragen" />
      )}

    </article>
  );
}
