/**
 * @file workshop-karten.tsx
 * @description Karten der Workshops, in denen ein Referenz-Projekt eingesetzt wird
 * (z. B. Travel-Planner in den Frontend-Workshops), mit nächstem Termin und Preis.
 * @module app/referenzen/[slug]/_components/workshop-karten
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";

import type { Workshop } from "@/types/workshop";

import { formatDateRange } from "@/utils/format-date-range";
import { formatDay } from "@/utils/format-day";
import { findNextTermin } from "@/utils/find-next-termin";
import { formatPrice } from "@/utils/format-price";
import { formatTerminStatus } from "@/utils/format-termin-status";

/** Props für {@link WorkshopKarten}. */
interface WorkshopKartenProps {
  workshops: Workshop[];
}

/**
 * Verlinkte Karten zu den Workshops. Ohne buchbaren Termin steht „Termin nach Absprache“,
 * damit die Karte nicht leer wirkt.
 *
 * @param props - Siehe {@link WorkshopKartenProps}
 * @returns Das Karten-Raster
 */
export default function WorkshopKarten({ workshops }: WorkshopKartenProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {workshops.map((workshop) => {
        const termin = findNextTermin(workshop.termine);
        const status = termin ? formatTerminStatus(termin.status) : null;
        const preis = Number(workshop.preis);

        return (
          <Link
            key={workshop.slug}
            href={`/workshops/${workshop.slug}`}
            className="flex flex-col rounded-xl border border-border bg-card p-6 text-foreground shadow-sm transition-colors hover:border-primary-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
          >
            {workshop.tag && <span className="font-mono text-xs text-accent">{workshop.tag}</span>}

            <span className="mt-2.5 text-[19px] font-bold tracking-[-0.45px]">{workshop.titel}</span>

            <span className="mt-1 text-[13px] text-muted">
              {[formatDay(workshop.dauer ?? 3), workshop.format].filter(Boolean).join(" · ")}
            </span>

            <span className={`mt-4.5 flex items-center gap-2 text-[13.5px] font-semibold ${status ? status.statusTextColor : "text-muted"}`}>
              <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${status ? status.dotColor : "bg-border-strong"}`} />
              {termin ? `${formatDateRange(termin.datumVon, termin.datumBis)} · ${status!.label}` : "Termin nach Absprache"}
            </span>

            <span className="mt-4 flex items-center justify-between border-t border-border pt-3.5 text-sm">
              <span>
                {preis > 0 ? (
                  <>
                    <span className="text-xs text-muted">ab </span>
                    <span className="font-bold">{formatPrice(preis)}</span>
                  </>
                ) : (
                  <span className="text-muted">Preis auf Anfrage</span>
                )}
              </span>
              <span aria-hidden="true" className="text-[13px] font-semibold text-accent">Details →</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
