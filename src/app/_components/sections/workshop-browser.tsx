/**
 * @file workshop-browser.tsx
 * @description Client-Komponente, die den Tag-Filter und die Workshop-Liste verbindet.
 * @module app/_components/sections/workshop-browser
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

"use client";

import { useState } from "react";

import type { Workshop } from "@/types/workshop";

import { sortWorkshopsByNextTermin } from "@/utils/sort-workshops-by-next-termin";

import WorkshopTagFilter from "./workshop-tag-filter";
import WorkshopZeile from "./workshop-zeile";

/** Props für {@link WorkshopBrowser}. */
interface WorkshopBrowserProps {
    workshops: Workshop[];
}

/**
 * Hält den aktiven Tag und rendert die passenden Workshops als kompakte Liste.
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

    return (
        <>
            <WorkshopTagFilter
                tags={tags}
                totalCount={workshops.length}
                activeTag={activeTag}
                onFilterChange={setActiveTag}
            />

            <ul className="m-0 list-none overflow-hidden rounded-xl border border-border p-0">
                {visibleWorkshops.map((workshop) => (
                    <WorkshopZeile key={workshop.id} workshop={workshop} />
                ))}
            </ul>
        </>
    );
}
