/**
 * @file workshop-sidebar.tsx
 * @description Sidebar der Workshop-Detailseite mit mitlaufender Buchungskarte: Preis,
 * nächste Termine und Aktionen (Buchung, Angebot, Benachrichtigung).
 * @module app/workshops/[slug]/_components/workshop-sidebar
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

"use client";

import TerminRow from "@/components/termin-row";
import Button from "@/components/ui/button";
import { useModal } from "@/providers/modal-provider";
import { Workshop } from "@/types/workshop";
import { formatPrice } from "@/utils/format-price";

import HakenIcon from "./haken-icon";

/** Hinweise unter den Buttons; gleichlautend mit den FAQ in data/workshop-faq.ts. */
const HINWEISE = [
  "Kostenlose Stornierung bis 14 Tage vorher",
  "Rechnung per E-Mail nach dem Workshop, Zahlungsziel 14 Tage",
  "Bei Absage durch mich: keine Kosten",
];

/**
 * Sidebar der Workshop-Detailseite. Das `<aside>` läuft als Grid-Zelle über die volle
 * Seitenhöhe, die Karte darin ist `sticky` — so beginnt sie neben dem Titel und
 * wandert bis zum Ende der Inhalte mit. Die Modals öffnen über den {@link useModal}-Kontext.
 * Nur „Platz reservieren“ ist ohne Termine deaktiviert — ein Angebot lässt sich
 * auch ohne festen Termin anfordern.
 *
 * @param workshop - Der anzuzeigende Workshop
 * @returns Die Sidebar
 */
export default function WorkshopSidebar(workshop: Workshop) {

    const { openBookingModal, openNotificationSignupModal, openQuoteRequestModal } = useModal();

    const nettoPrice = Number(workshop.preis);
    const bruttoPrice = nettoPrice * 1.19; // Annahme: 19% USt.
    const hatTermine = Boolean(workshop.termine && workshop.termine.length > 0);

    return (
        <aside aria-label="Buchung" className="pb-18 lg:pt-14">

          <div className="sticky top-24">

            <div className="rounded-xl border border-border bg-card p-6 shadow-lg">

              {/* Jetzt buchen */}
              <div className="text-[11px] font-semibold uppercase tracking-[1.5px] text-accent">
                Jetzt buchen
              </div>

              {/* Preis */}
              {nettoPrice > 0 ? (
                <>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[30px] font-bold tracking-[-0.8px] text-foreground">{formatPrice(nettoPrice)}</span>
                    <span className="text-[13px] text-muted">netto / Person</span>
                  </div>
                  <div className="mt-0.5 text-xs text-muted">zzgl. USt. · brutto {formatPrice(bruttoPrice)}</div>
                </>
              ) : (
                <div className="mt-2 text-[30px] font-bold tracking-[-0.8px] text-foreground">Preis auf Anfrage</div>
              )}

              {/* Nächste Termine */}
              <div className="mb-2.5 mt-5 text-[11px] font-semibold uppercase tracking-[1.5px] text-muted">
                Nächste Termine
              </div>

              <div className="flex flex-col gap-2">
                  {hatTermine ? (
                      workshop.termine!.map((termin) => (
                          <TerminRow key={termin.id} termin={termin} />
                      ))
                  ) : (
                      <div className="rounded-md bg-surface px-3 py-2.5 text-[13px] text-muted">
                          Termin nach Absprache – auch als Inhouse-Schulung. Fordern Sie einfach ein unverbindliches Angebot an.
                      </div>
                  )}
              </div>

              {/* Aktionen: eine Hauptaktion, eine Nebenaktion, Benachrichtigung zurückgenommen */}
              <div className="mt-5 flex flex-col gap-2">

                <Button
                  variant="primary"
                  fullWidth
                  disabled={!hatTermine}
                  onClick={() => openBookingModal(workshop)}>
                  Platz reservieren
                </Button>

                <Button
                  variant="muted"
                  fullWidth
                  onClick={() => openQuoteRequestModal(workshop)}>
                  Angebot anfordern
                </Button>

                <Button
                  variant="dashed"
                  size="xs"
                  fullWidth
                  onClick={() => openNotificationSignupModal(workshop)}>
                  Bei neuen Terminen benachrichtigen
                </Button>

              </div>

              {/* Hinweise */}
              <ul className="m-0 mt-5 flex list-none flex-col gap-2 border-t border-dashed border-border p-0 pt-4 text-[13px] leading-[1.45] text-foreground">
                {HINWEISE.map((hinweis) => (
                  <li key={hinweis} className="flex gap-2">
                    <HakenIcon className="size-4 text-success-600" />
                    {hinweis}
                  </li>
                ))}
              </ul>

            </div>

            {/* Sprung zum FAQ-Abschnitt */}
            <a
                href="#faq"
                className="mt-4 flex items-center gap-2.5 rounded-lg bg-primary-50 px-4 py-3.5 text-sm font-medium text-primary-900 transition-colors hover:bg-primary-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
              >
                <svg
                  aria-hidden="true"
                  className="size-5 shrink-0 text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.4" />
                  <path d="M12 17h.01" />
                </svg>
                Fragen zu Ablauf und Buchung <span aria-hidden="true">→</span>
              </a>

          </div>

        </aside>
    );
}
