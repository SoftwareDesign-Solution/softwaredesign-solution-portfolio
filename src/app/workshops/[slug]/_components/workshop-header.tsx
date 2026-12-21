/**
 * @file workshop-header.tsx
 * @description Kopfbereich der Workshop-Detailseite: Breadcrumbs, Kicker, Titel,
 * Kurzbeschreibung und Eckdaten (Dauer/Format/Sprache/nächster Termin) auf heller Fläche.
 * @module app/workshops/[slug]/_components/workshop-header
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Kicker from "@/components/kicker";
import { Workshop } from "@/types/workshop";
import { formatDateRange } from "@/utils/format-date-range";
import { formatDay } from "@/utils/format-day";
import { findNextTermin } from "@/utils/find-next-termin";

import Breadcrumbs from "./breadcrumbs";
import StatItem from "./stat-item";

/**
 * Kopfbereich der Workshop-Detailseite auf Weiß; die Abschnitts-Navigation darunter
 * schließt ihn mit einer feinen Linie ab.
 *
 * @param workshop - Der anzuzeigende Workshop
 * @returns Den Kopfbereich
 */
export default function WorkshopHeader(workshop: Workshop) {

    // Erster noch buchbarer Termin; ausgebuchte Termine sind für die Eckdaten uninteressant
    const naechsterTermin = findNextTermin(workshop.termine);

    return (
        <section className="pb-10 pt-10 md:pt-14">

            {/* Breadcrumbs */}
            <Breadcrumbs items={[ { label: "Start", href: "/" }, { label: "Workshops", href: "/#workshops" }, { label: workshop.titel, href: "" } ]} />

            <Kicker>{workshop.tag ? `Workshop · ${workshop.tag}` : "Workshop"}</Kicker>

            {/* Titel */}
            <h1 className="mb-4 text-[40px] font-bold leading-11 tracking-[-1px] text-foreground wrap-anywhere hyphens-auto">
                {workshop.titel}
            </h1>

            {/* Kurzbeschreibung */}
            <p className="m-0 max-w-160 text-lg leading-[1.55] text-muted">
                {workshop.kurzbeschreibung}
            </p>

            {/* Eckdaten */}
            {/* gap-px auf bg-border ergibt die Trennlinien zwischen den Zellen, egal ob 2×2 oder 4×1 */}
            <dl className="mt-8 grid max-w-170 grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
                <StatItem label="Dauer" value={formatDay(workshop.dauer ?? 3)} />
                <StatItem label="Format" value={workshop.format} />
                <StatItem label="Sprache" value={workshop.sprache} />
                <StatItem
                    label="Nächster Termin"
                    value={naechsterTermin ? formatDateRange(naechsterTermin.datumVon, naechsterTermin.datumBis) : "Nach Absprache"}
                />
            </dl>

        </section>
    );
}
