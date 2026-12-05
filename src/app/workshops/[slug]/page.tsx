/**
 * @file page.tsx
 * @description Workshop-Detailseite (/workshops/[slug]): lädt den Workshop
 * serverseitig und rendert Header, Detailinhalte, die Buchungs-Sidebar und das Inhouse-Band.
 * @module app/workshops/[slug]/page
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { getWorkshop } from "@/app/actions/get-workshop";
import JsonLd from "@/components/json-ld";
import KontaktBand from "@/components/kontakt-band";
import { baseOpenGraph, SITE_NAME } from "@/lib/site";
import { buildWorkshopGraph } from "@/lib/structured-data";

import WorkshopDetails from "./_components/workshop-details";
import WorkshopHeader from "./_components/workshop-header";
import WorkshopSidebar from "./_components/workshop-sidebar";

// Immer dynamisch rendern, da der Workshop live aus der DB kommt (kein Static Caching)
export const dynamic = "force-dynamic";

/** Props für {@link WorkshopDetailsPage} und {@link generateMetadata}. */
interface WorkshopDetailsPageProps {
    params: Promise<{
        /** URL-Slug des Workshops. */
        slug: string;
    }>;
}

/**
 * Generiert dynamische Meta-Tags (Titel/Beschreibung) anhand des geladenen Workshops.
 *
 * @param props - Siehe {@link WorkshopDetailsPageProps}
 * @returns Die Meta-Tags für diese Workshop-Seite
 */
export async function generateMetadata({ params }: WorkshopDetailsPageProps): Promise<Metadata> {
    const { slug } = await params;

    const workshop = await getWorkshop(slug);

    if (!workshop) {
        return {
            title: `Workshop nicht gefunden | ${SITE_NAME}`,
            description: "Der angeforderte Workshop wurde nicht gefunden.",
            robots: { index: false },
        };
    }

    // Workshop-Titel zuerst: Suchende tippen "React Workshop", nicht den Markennamen
    const title = `${workshop.titel} – Workshop | ${SITE_NAME}`;
    const description = `${workshop.titel} mit Manuel Kübler. ${workshop.kurzbeschreibung}. Termine & Buchung.`;
    const url = `/workshops/${workshop.slug}`;

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { ...baseOpenGraph, title, description, url },
    };
};

/**
 * Workshop-Detailseite (/workshops/[slug]): lädt den Workshop serverseitig und
 * rendert Header, Detailinhalte und die Buchungs-Sidebar. Löst `notFound()` aus,
 * wenn kein aktiver Workshop mit diesem Slug existiert.
 *
 * Layout: Header und Inhalte teilen sich die linke Spalte, die Sidebar steht rechts
 * daneben und läuft über die volle Höhe mit — dadurch beginnt die Buchungskarte
 * neben dem Titel und bleibt beim Scrollen bis zum FAQ sichtbar.
 *
 * @param props - Siehe {@link WorkshopDetailsPageProps}
 * @returns Die Workshop-Detailseite
 */
export default async function WorkshopDetailsPage({ params }: WorkshopDetailsPageProps) {

    const { slug } = await params;

    const workshop = await getWorkshop(slug);

    if (!workshop) {
       notFound();
    }

    return (
        <article>

            {/* Strukturierte Daten: Breadcrumb, Kurs und Online-Termine als Events */}
            <JsonLd data={buildWorkshopGraph(workshop)} />

            <div>
                <div className="mx-auto grid max-w-page grid-cols-1 gap-x-14 px-6 lg:grid-cols-[minmax(0,1fr)_360px]">

                    <div className="min-w-0 pb-18">

                        {/* Workshop Header */}
                        <WorkshopHeader {...workshop} />

                        {/* Workshop Details */}
                        <WorkshopDetails {...workshop} />

                    </div>

                    {/* Workshop Sidebar */}
                    <WorkshopSidebar {...workshop} />

                </div>
            </div>

            {/* Inhouse-Band */}
            <KontaktBand
                kicker="Inhouse"
                titel="Den Workshop für Ihr Team."
                text="Remote oder bei Ihnen vor Ort, mit Ihrem Termin und den Themen, die Ihr Team braucht."
                ctaText="Inhouse-Angebot anfordern"
            />

        </article>
    );
}
