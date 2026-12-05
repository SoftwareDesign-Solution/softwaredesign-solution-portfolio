/**
 * @file workshops-section.tsx
 * @description "Workshops"-Sektion der Startseite: Überschrift, Inhouse-CTA und die filterbare Workshop-Liste.
 * @module app/_components/sections/workshops-section
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";

import { Workshop } from "@/types/workshop";

import SectionHeader from "../section-header";
import WorkshopBrowser from "./workshop-browser";

/** Props für {@link WorkshopsSection}. */
interface WorkshopsSectionProps {
    /** Alle aktiven Workshops, von der Startseite einmal geladen. */
    workshops: Workshop[];
}

/**
 * "Workshops"-Sektion der Startseite: Überschrift, Inhouse-Link und der {@link WorkshopBrowser}.
 *
 * @param props - Siehe {@link WorkshopsSectionProps}
 * @returns Die Workshops-Sektion
 */
export default function WorkshopsSection({ workshops }: WorkshopsSectionProps) {
    return (
        <section id="workshops" className="mx-auto max-w-page scroll-mt-18 px-6 pt-28">

            <SectionHeader
                title="Workshops"
                action={
                    <Link href="/anfrage" className="text-sm font-semibold text-primary-700 hover:text-primary-600">
                        Inhouse-Angebot anfordern <span aria-hidden="true">→</span>
                    </Link>
                }
            >
                Wissen mit Praxisbezug.
            </SectionHeader>

            <WorkshopBrowser workshops={workshops} />

            <p className="mt-3.5 text-[13px] text-muted">
                Kein passender Termin? Auf jeder Workshop-Seite können Sie sich für neue Termine vormerken lassen.
            </p>

        </section>
    );
};
