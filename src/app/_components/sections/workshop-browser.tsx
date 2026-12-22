/**
 * @file workshop-browser.tsx
 * @description Client-Komponente, die den Tag-Filter und die Workshop-Liste verbindet.
 * Die Liste ist in „Offene Termine“ und „Auf Anfrage“ geteilt.
 * @module app/_components/sections/workshop-browser
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

"use client";

import { useState } from "react";

import type { Workshop } from "@/types/workshop";

// import Button from "@/components/ui/button"; – Button entfällt, siehe „Auf Anfrage“ unten
import { findNextTermin } from "@/utils/find-next-termin";
import { sortWorkshopsByNextTermin } from "@/utils/sort-workshops-by-next-termin";

import WorkshopTagFilter from "./workshop-tag-filter";
import WorkshopZeile from "./workshop-zeile";

/** Props für {@link WorkshopBrowser}. */
interface WorkshopBrowserProps {
    workshops: Workshop[];
}

/**
 * Hält den aktiven Tag und rendert die passenden Workshops als kompakte Liste, geteilt in
 * Workshops mit buchbarem Termin und Workshops auf Anfrage. Eine leere Gruppe (z. B. durch
 * den Tag-Filter) wird ausgeblendet.
 *
 * @param props.workshops - Alle aktiven Workshops
 * @returns Tag-Filter und Workshop-Liste
 */
export default function WorkshopBrowser({ workshops }: WorkshopBrowserProps) {

    const [activeTag, setActiveTag] = useState<string | null>(null);

    const tagNames = [...new Set(workshops.flatMap((workshop) => workshop.tag ? [workshop.tag] : []))];

    const tags = tagNames.map((name) => ({
        name,
        count: workshops.filter((workshop) => workshop.tag === name).length,
    }));

    // Workshops mit buchbarem Termin zuerst, nach Datum; die übrigen in redaktioneller Reihenfolge
    const sortedWorkshops = sortWorkshopsByNextTermin(workshops);

    const visibleWorkshops = activeTag
        ? sortedWorkshops.filter((workshop) => workshop.tag === activeTag)
        : sortedWorkshops;

    // Zwei Gruppen: buchbar ist, wer einen nicht ausgebuchten Termin hat; alle anderen sind „auf Anfrage“
    const offeneWorkshops = visibleWorkshops.filter((workshop) => findNextTermin(workshop.termine));
    const anfrageWorkshops = visibleWorkshops.filter((workshop) => !findNextTermin(workshop.termine));

    return (
        <>
            <WorkshopTagFilter
                tags={tags}
                totalCount={workshops.length}
                activeTag={activeTag}
                onFilterChange={setActiveTag}
            />

            {/* Bisherige Liste ohne Gruppen, ersetzt durch „Offene Termine“ und „Auf Anfrage“
            <ul className="m-0 list-none overflow-hidden rounded-xl border border-border p-0">
                {visibleWorkshops.map((workshop) => (
                    <WorkshopZeile key={workshop.id} workshop={workshop} />
                ))}
            </ul>
            */}

            {offeneWorkshops.length > 0 && (
                <div className="mb-10">
                    <h3 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[1.5px] text-muted">
                        Offene Termine · remote per Teams
                    </h3>
                    <ul className="m-0 list-none overflow-hidden rounded-xl border border-border p-0">
                        {offeneWorkshops.map((workshop) => (
                            <WorkshopZeile key={workshop.id} workshop={workshop} />
                        ))}
                    </ul>
                </div>
            )}

            {anfrageWorkshops.length > 0 && (
                <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                        <div className="min-w-0 flex-[1_1_420px]">
                            <h3 className="text-[11px] font-semibold uppercase tracking-[1.5px] text-muted">
                                Auf Anfrage · als Inhouse-Schulung oder Termin nach Absprache
                            </h3>
                            <p className="mt-1 text-[13px] leading-normal text-muted">
                                Für diese Workshops plane ich den Termin gemeinsam mit Ihnen — für Ihr Team oder als offenen Termin, sobald genug Interesse besteht.
                            </p>
                        </div>
                        {/* Doppelt zu „Inhouse-Angebot anfordern“ oben rechts in der Sektion
                        <Button href="/anfrage" size="sm">
                            Angebot anfordern
                        </Button>
                        */}
                    </div>
                    <ul className="m-0 list-none overflow-hidden rounded-xl border border-border p-0">
                        {anfrageWorkshops.map((workshop) => (
                            <WorkshopZeile key={workshop.id} workshop={workshop} />
                        ))}
                    </ul>
                </div>
            )}
        </>
    );
}
