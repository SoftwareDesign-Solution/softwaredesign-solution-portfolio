/**
 * @file hero-section.tsx
 * @description Hero-Sektion der Startseite: Headline, Kurztext, CTAs, Technologie-Zeile,
 * rechts Porträt bzw. die nächsten Workshop-Termine, darunter die Kennzahlen.
 * @module app/_components/sections/hero-section
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Image from "next/image";
import Link from "next/link";

import Kicker from "@/components/kicker";
import { Workshop } from "@/types/workshop";
import { findNextTermin } from "@/utils/find-next-termin";
import { formatDateRange } from "@/utils/format-date-range";
import { formatPrice } from "@/utils/format-price";

/**
 * Pfad zum Porträtfoto unter `public/`, z. B. `/assets/manuel-kuebler.jpg`.
 * Solange `null`, zeigt der Hero rechts die nächsten Workshop-Termine statt eines Platzhalters.
 */
const PORTRAIT_SRC: string | null = null;

// Wie viele terminierte Workshops die Karte rechts im Hero höchstens zeigt
const MAX_NAECHSTE_WORKSHOPS = 3;

/** Props für {@link HeroSection}. */
interface HeroSectionProps {
    /** Alle aktiven Workshops (für nächste Termine und Anzahl). */
    workshops: Workshop[];
}

/**
 * Hero-Sektion der Startseite auf Weiß, abgeschlossen durch eine feine Linie.
 *
 * @param props - Siehe {@link HeroSectionProps}
 * @returns Die Hero-Sektion
 */
export default function HeroSection({ workshops }: HeroSectionProps) {

    // Workshops mit buchbarem Termin, nach Datum des nächsten Termins sortiert
    const naechsteWorkshops = workshops
        .map((workshop) => ({ workshop, termin: findNextTermin(workshop.termine) }))
        .filter((eintrag) => eintrag.termin !== undefined)
        .sort((a, b) => a.termin!.datumVon.localeCompare(b.termin!.datumVon))
        .slice(0, MAX_NAECHSTE_WORKSHOPS);

    const kennzahlen = [
        { wert: "12+", label: "Jahre Projekterfahrung" },
        { wert: "4", label: "Schwerpunkte" },
        { wert: String(workshops.length), label: "Workshops im Programm" },
        { wert: "Remote", label: "oder vor Ort bei Ihnen" },
    ];

    return (
        <section className="border-b border-border">

            <div className="mx-auto grid max-w-page grid-cols-1 items-center gap-14 px-6 pb-12 pt-14 md:pt-20 lg:grid-cols-[minmax(0,1fr)_400px]">

                <div>
                    <Kicker>Manuel Kübler · Entwickler &amp; IT-Trainer</Kicker>

                    {/*
                    <h1 className="text-[40px] font-bold leading-[1.02] tracking-[-1.2px] text-foreground md:text-[64px] md:tracking-[-2.2px]">
                        Hochqualitative Software-Entwicklung.
                    </h1>

                    <p className="mt-6 max-w-150 text-lg leading-[1.55] text-muted">
                        Ich berate, entwickle und schule Sie und Ihr Team in den Bereichen{" "}
                        <span className="font-semibold text-foreground">Software-, Web- und App-Entwicklung</span> sowie
                        SAP Business One — von der ersten Konzeption bis zur praxisnahen Schulung Ihrer Mitarbeiter.
                    </p>
                    */}

                    <h1 className="text-[36px] font-bold leading-[1.1] tracking-[-1px] text-foreground md:text-[52px] md:tracking-[-1.6px]">
    <span className="block">Software entwickeln.</span>
    <span className="block">SAP Business One erweitern.</span>
    <span className="block">Teams schulen.</span>
</h1>

<p className="mt-6 max-w-150 text-lg leading-[1.6] text-muted">
    Ich begleite Unternehmen von der Konzeption bis zur Umsetzung – mit individuellen{" "}
    <span className="font-semibold text-foreground">Web- und .NET-Anwendungen</span>, Add-ons und
    Schnittstellen für <span className="font-semibold text-foreground">SAP Business One</span> sowie
    praxisnahen <span className="font-semibold text-foreground">Workshops</span>.
</p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Link
                            href="/anfrage"
                            className="inline-flex items-center gap-2.5 rounded-md bg-primary-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-primary-800"
                        >
                            Anfragen
                            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />
                                <path d="M3.5 7l8.5 6 8.5-6" />
                            </svg>
                        </Link>

                        {/* Profil-Download vorerst ausgeblendet, bis das PDF bereitsteht
                        <Link
                            href="/anfrage"
                            className="inline-flex items-center gap-2.5 rounded-md bg-surface px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-border"
                        >
                            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 4v11" />
                                <path d="M7 10l5 5 5-5" />
                                <path d="M5 20h14" />
                            </svg>
                            Profil herunterladen
                        </Link>
                        */}
                    </div>

                    {/*
                    <p className="mt-3.5 text-xs text-muted">
                        PDF · Projekte, Technologien und Werdegang · Stand 11/2026
                    </p>
                    */}

                    <p className="mt-8 font-mono text-xs leading-[1.6] text-accent">
                        .NET · React · Vue.js · Angular · Laravel · Node.js · SAP Business One · coresuite
                    </p>
                </div>

                {PORTRAIT_SRC ? (

                    /* Porträt mit Hinweis auf den nächsten Workshop */
                    <div className="relative pb-7">
                        <Image
                            src={PORTRAIT_SRC}
                            alt="Manuel Kübler"
                            width={800}
                            height={960}
                            priority
                            className="h-120 w-full rounded-xl object-cover"
                        />
                        {naechsteWorkshops[0] && (
                            <Link
                                href={`/workshops/${naechsteWorkshops[0].workshop.slug}`}
                                className="absolute bottom-0 left-0 flex items-center gap-3.5 rounded-xl border border-border bg-card px-4.5 py-3.5 shadow-lg transition-colors hover:border-primary-200 lg:-left-8"
                            >
                                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-success-500" />
                                <span>
                                    <span className="block text-[11px] font-semibold uppercase tracking-[1.5px] text-muted">Nächster Workshop</span>
                                    <span className="mt-0.5 block text-[14.5px] font-semibold text-foreground">
                                        {naechsteWorkshops[0].workshop.titel} · {formatDateRange(naechsteWorkshops[0].termin!.datumVon, naechsteWorkshops[0].termin!.datumBis)}
                                    </span>
                                </span>
                                <span aria-hidden="true" className="text-accent">→</span>
                            </Link>
                        )}
                    </div>

                ) : naechsteWorkshops.length > 0 ? (

                    /* Ohne Foto: die nächsten Termine als Karte */
                    <aside aria-label="Nächste Workshops" className="rounded-xl border border-border bg-card p-6 shadow-lg">
                        <div className="text-[11px] font-semibold uppercase tracking-[1.5px] text-accent">Nächste Workshops</div>
                        <ul className="m-0 mt-3 list-none p-0">
                            {naechsteWorkshops.map(({ workshop, termin }) => (
                                <li key={workshop.id} className="border-b border-border">
                                    <Link href={`/workshops/${workshop.slug}`} className="flex items-center justify-between gap-3 py-3.5 text-foreground transition-colors hover:text-accent">
                                        <span>
                                            <span className="block text-[15px] font-semibold">{workshop.titel}</span>
                                            <span className="mt-0.5 block text-[13px] text-muted">
                                                {formatDateRange(termin!.datumVon, termin!.datumBis)}
                                            </span>
                                        </span>
                                        {Number(workshop.preis) > 0 && (
                                            <span className="whitespace-nowrap text-[13px] font-semibold text-accent">
                                                ab {formatPrice(Number(workshop.preis))}
                                            </span>
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link href="#workshops" className="mt-3.5 inline-block text-[13px] font-semibold text-accent hover:text-primary-600">
                            Alle {workshops.length} Workshops →
                        </Link>
                    </aside>

                ) : null}

            </div>

            {/* Kennzahlen */}
            <div className="mx-auto max-w-page px-6 pb-10">
                <dl className="m-0 grid grid-cols-2 gap-6 border-t border-border pt-6 md:grid-cols-4">
                    {kennzahlen.map(({ wert, label }) => (
                        // flex-col-reverse: Wert optisch oben, im DOM aber Begriff (dt) vor Wert (dd)
                        <div key={label} className="flex flex-col-reverse">
                            <dt className="mt-0.5 text-[13px] text-foreground">{label}</dt>
                            <dd className="m-0 text-[28px] font-bold tracking-[-1px] text-foreground">{wert}</dd>
                        </div>
                    ))}
                </dl>
            </div>

        </section>
    );
};
