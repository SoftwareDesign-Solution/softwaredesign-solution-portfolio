/**
 * @file workshop-details.tsx
 * @description Hauptinhalt der Workshop-Detailseite: Abschnitts-Navigation, Überblick mit
 * Lernzielen, Agenda als Zeitstrahl, Zielgruppe/Voraussetzungen, Trainer-Profil und FAQ.
 * @module app/workshops/[slug]/_components/workshop-details
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";
import type { CSSProperties } from "react";

import Abschnitt from "@/components/abschnitt";
import FaqListe from "@/components/faq-liste";
import { WORKSHOP_FAQ } from "@/data/workshop-faq";
import { Workshop } from "@/types/workshop";

import HakenIcon from "./haken-icon";

/**
 * Formatiert eine laufende Nummer zweistellig ("01", "02", …).
 *
 * @param index - Nullbasierter Index
 * @returns Die Nummer mit führender Null
 */
const nummer = (index: number) => String(index + 1).padStart(2, "0");

/**
 * Hauptinhalt der Workshop-Detailseite. Abschnitte ohne Daten (z.B. leere Agenda)
 * entfallen samt Eintrag in der Abschnitts-Navigation.
 *
 * @param workshop - Der anzuzeigende Workshop
 * @returns Den Hauptinhalt der Detailseite
 */
export default function WorkshopDetails(workshop: Workshop) {

    const agenda = workshop.agenda ?? [];
    const lernziele = workshop.lernziele ?? [];
    const zielgruppe = workshop.zielgruppe ?? [];
    const voraussetzungen = workshop.voraussetzungen ?? [];

    // Navigation nur zu Abschnitten, die auch gerendert werden
    const navigation = [
        { href: "#ueberblick", label: "Überblick", sichtbar: true },
        { href: "#agenda", label: "Agenda", sichtbar: agenda.length > 0 },
        { href: "#zielgruppe", label: "Zielgruppe", sichtbar: zielgruppe.length > 0 || voraussetzungen.length > 0 },
        { href: "#trainer", label: "Trainer", sichtbar: Boolean(workshop.trainer) },
        { href: "#faq", label: "FAQ", sichtbar: WORKSHOP_FAQ.length > 0 },
    ].filter((eintrag) => eintrag.sichtbar);

    // Initialen als Platzhalter, solange kein Trainer-Foto eingebunden ist
    const initialen = (workshop.trainer?.name ?? "")
        .split(" ")
        .map((teil) => teil.charAt(0))
        .join("")
        .slice(0, 2);

    return (
        <div>

            {/* Abschnitts-Navigation */}
            <nav aria-label="Abschnitte" className="border-b border-border">
                <ul className="m-0 flex list-none flex-wrap gap-x-8 p-0 text-sm font-medium">
                    {navigation.map((eintrag) => (
                        <li key={eintrag.href}>
                            <a
                                href={eintrag.href}
                                className="-mb-px block border-b-2 border-transparent py-4 text-foreground transition-colors hover:border-primary-700 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
                            >
                                {eintrag.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>


            {/* Überblick: Beschreibung + Lernziele */}
            <Abschnitt id="ueberblick" kicker="Überblick" titel="Über den Workshop">

                {/* HTML kommt aus einem redaktionell gepflegten Rich-Text-Feld der DB, nicht von Nutzereingaben */}
                <div
                    id="description"
                    className="max-w-180 text-base leading-[1.65] text-foreground wrap-anywhere hyphens-auto"
                    dangerouslySetInnerHTML={{
                        __html: workshop.beschreibung ?? "",
                    }}
                />

                {lernziele.length > 0 && (
                    <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-bold tracking-[-0.45px] text-foreground">Was Sie mitnehmen</h3>
                        <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-3.5 p-0 md:grid-cols-2">
                            {lernziele.map((ziel) => (
                                <li key={ziel} className="flex gap-2.5 text-[14.5px] leading-normal text-foreground">
                                    <HakenIcon />
                                    {ziel}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

            </Abschnitt>


            {/* Agenda als Zeitstrahl */}
            {agenda.length > 0 && (
                <Abschnitt id="agenda" kicker="Agenda" titel="Tagesablauf">
                    <ol className="m-0 list-none border-l-2 border-primary-100 p-0">
                        {agenda.map((tag, index) => {
                            const inhalte = tag.inhalte ?? [];
                            return (
                                <li key={tag.titel} className="relative pb-9 pl-8 last:pb-0">

                                    {/* Punkt auf der Linie: -left-[7px] zentriert 12px-Kreis auf 2px-Linie */}
                                    <span aria-hidden="true" className="absolute -left-[7px] top-1 size-3 rounded-full border-2 border-primary-700 bg-card" />

                                    <div className="font-mono text-xs text-accent">
                                        Tag {index + 1} · {inhalte.length} {inhalte.length === 1 ? "Thema" : "Themen"}
                                    </div>

                                    <h3 className="mb-3.5 mt-1 text-xl font-bold tracking-[-0.45px] text-foreground">{tag.titel}</h3>

                                    {/* Ab sm zweispaltig, aber spaltenweise gefüllt (01–03 links, 04–06 rechts), damit man den Ablauf von oben nach unten liest */}
                                    <ul
                                        className="m-0 grid list-none grid-cols-1 gap-x-6 p-0 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-[repeat(var(--zeilen),auto)]"
                                        style={{ "--zeilen": Math.ceil(inhalte.length / 2) } as CSSProperties}
                                    >
                                        {inhalte.map((punkt, punktIndex) => (
                                            <li key={punkt} className="flex gap-2.5 border-b border-border py-2 text-[14.5px] leading-[1.45] text-foreground">
                                                <span className="pt-0.5 font-mono text-[11px] text-muted">{nummer(punktIndex)}</span>
                                                {punkt}
                                            </li>
                                        ))}
                                    </ul>

                                </li>
                            );
                        })}
                    </ol>
                </Abschnitt>
            )}


            {/* Zielgruppe / Voraussetzungen */}
            {(zielgruppe.length > 0 || voraussetzungen.length > 0) && (
                <Abschnitt id="zielgruppe" kicker="Zielgruppe" titel="Für wen ist der Workshop geeignet?">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {[
                            { titel: "Zielgruppe", punkte: zielgruppe },
                            { titel: "Voraussetzungen", punkte: voraussetzungen },
                        ]
                            .filter((block) => block.punkte.length > 0)
                            .map((block) => (
                                <div key={block.titel} className="rounded-xl border border-border bg-card p-6">
                                    <h3 className="mb-3.5 text-lg font-bold text-foreground">{block.titel}</h3>
                                    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                                        {block.punkte.map((punkt) => (
                                            <li key={punkt} className="flex gap-2.5 text-[14.5px] leading-normal text-foreground">
                                                <HakenIcon className="size-4.5 text-success-600" />
                                                {punkt}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                    </div>
                </Abschnitt>
            )}


            {/* Trainer */}
            {workshop.trainer && (
                <Abschnitt id="trainer" kicker="Referent" titel="Über den Trainer">
                    <div className="flex flex-wrap items-start gap-7 rounded-xl border border-border bg-card p-7">

                        <div aria-hidden="true" className="flex size-24 shrink-0 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-900">
                            {initialen}
                        </div>

                        <div className="min-w-0 flex-[1_1_320px]">
                            <h3 className="text-[22px] font-bold tracking-[-0.5px] text-foreground wrap-anywhere">
                                {workshop.trainer.name}
                            </h3>
                            <div className="mt-1 text-[13px] text-muted wrap-anywhere">
                                {workshop.trainer.titel}
                            </div>
                            <p className="mt-3.5 max-w-180 whitespace-pre-line text-[15px] leading-[1.65] text-foreground wrap-anywhere hyphens-auto">
                                {workshop.trainer.bio}
                            </p>
                        </div>

                    </div>
                </Abschnitt>
            )}


            {/* FAQ – vorerst nur allgemeine Fragen aus data/workshop-faq.ts */}
            {WORKSHOP_FAQ.length > 0 && (
                <Abschnitt
                    id="faq"
                    kicker="FAQ"
                    titel="Häufige Fragen."
                    beschreibung={
                        <>
                            Ihre Frage ist nicht dabei?{" "}
                            <Link href="/anfrage" className="font-medium text-accent underline underline-offset-2 hover:text-accent-hover">
                                Schreiben Sie mir.
                            </Link>
                        </>
                    }
                >
                    <FaqListe fragen={WORKSHOP_FAQ} />
                </Abschnitt>
            )}

        </div>
    );
};
