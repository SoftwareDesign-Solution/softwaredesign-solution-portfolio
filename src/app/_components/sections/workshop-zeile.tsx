/**
 * @file workshop-zeile.tsx
 * @description Kompakte, verlinkte Zeile für einen Workshop in der Workshop-Liste der Startseite.
 * @module app/_components/sections/workshop-zeile
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";

import type { Workshop } from "@/types/workshop";

import { formatDateRange } from "@/utils/format-date-range";
import { formatDay } from "@/utils/format-day";
import { findNextTermin } from "@/utils/find-next-termin";
import { formatPrice } from "@/utils/format-price";
import { formatTerminStatus } from "@/utils/format-termin-status";

/** Props für {@link WorkshopZeile}. */
interface WorkshopZeileProps {
    workshop: Workshop;
}

/**
 * Eine Zeile pro Workshop: Kategorie, Titel, Kurzbeschreibung, Dauer, nächster Termin
 * mit Status und Preis. Die ganze Zeile führt zur Detailseite; Lernziele und Aktionen
 * stehen erst dort, damit die Liste kurz bleibt.
 *
 * @param props - Siehe {@link WorkshopZeileProps}
 * @returns Die Workshop-Zeile
 */
export default function WorkshopZeile({ workshop }: WorkshopZeileProps) {

    const termin = findNextTermin(workshop.termine);
    const status = termin ? formatTerminStatus(termin.status) : null;
    const preis = Number(workshop.preis);

    return (
        <li className="border-b border-border last:border-b-0">
            <Link
                href={`/workshops/${workshop.slug}`}
                className="flex flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4.5 text-foreground transition-colors hover:bg-primary-50/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-700"
            >

                {/* Kategorie, Titel, Kurzbeschreibung */}
                <span className="min-w-0 flex-[999_1_340px]">
                    <span className="flex flex-wrap items-center gap-2.5">
                        {workshop.tag && (
                            <span className="rounded-sm bg-primary-50 px-2 py-0.5 text-[11px] font-semibold tracking-[0.5px] text-primary-900">
                                {workshop.tag}
                            </span>
                        )}
                        <span className="text-[16.5px] font-bold tracking-[-0.3px]">{workshop.titel}</span>
                    </span>
                    <span className="mt-1.5 block text-sm leading-normal text-muted">{workshop.kurzbeschreibung}</span>
                </span>

                {/* Dauer */}
                <span className="w-18 text-sm">{formatDay(workshop.dauer ?? 3)}</span>

                {/* Nächster Termin mit Status */}
                <span className={`flex w-44 items-center gap-2 text-sm font-semibold ${status ? status.statusTextColor : "text-muted"}`}>
                    <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${status ? status.dotColor : "bg-border-strong"}`} />
                    {termin ? formatDateRange(termin.datumVon, termin.datumBis) : "Nach Absprache"}
                </span>

                {/* Verworfen: „Remote oder Inhouse“ statt „Nach Absprache“ – passt nicht zur
                    einheitlichen Bezeichnung auf Karte und Detailseite
                {termin && status ? (
                    <span className={`flex w-44 items-center gap-2 text-sm font-semibold ${status.statusTextColor}`}>
                        <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${status.dotColor}`} />
                        {formatDateRange(termin.datumVon, termin.datumBis)}
                    </span>
                ) : (
                    <span className="w-44 text-sm text-muted">Remote oder Inhouse</span>
                )}
                */}

                {/* Preis */}
                <span className="w-26 text-right text-sm">
                    {preis > 0 ? (
                        <>
                            <span className="text-xs text-muted">ab </span>
                            <span className="font-bold">{formatPrice(preis)}</span>
                        </>
                    ) : (
                        <span className="text-muted">auf Anfrage</span>
                    )}
                </span>

                <span aria-hidden="true" className="w-18 text-right text-[13px] font-semibold text-accent">
                    Details →
                </span>

            </Link>
        </li>
    );
}
