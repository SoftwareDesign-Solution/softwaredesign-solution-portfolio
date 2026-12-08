/**
 * @file workshop-agenda.tsx
 * @description Abschnitt „Agenda“ der Workshop-Detailseite: Tagesablauf als Zeitstrahl.
 * @module app/workshops/[slug]/_components/workshop-agenda
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { CSSProperties } from "react";

import Abschnitt from "@/components/abschnitt";
import { Agenda } from "@/types/agenda";

/**
 * Formatiert eine laufende Nummer zweistellig ("01", "02", …).
 *
 * @param index - Nullbasierter Index
 * @returns Die Nummer mit führender Null
 */
const nummer = (index: number) => String(index + 1).padStart(2, "0");

/**
 * Abschnitt „Agenda“: ein Eintrag pro Tag auf einer senkrechten Linie, darunter die Themen.
 *
 * @param props.agenda - Die Agenda-Blöcke (ein Block pro Tag)
 * @returns Den Agenda-Abschnitt
 */
export default function WorkshopAgenda({ agenda }: { agenda: Agenda[] }) {
    return (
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
    );
}
