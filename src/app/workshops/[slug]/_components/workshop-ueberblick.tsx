/**
 * @file workshop-ueberblick.tsx
 * @description Abschnitt „Überblick“ der Workshop-Detailseite: Beschreibung und Lernziele.
 * @module app/workshops/[slug]/_components/workshop-ueberblick
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Abschnitt from "@/components/abschnitt";

import HakenIcon from "./haken-icon";

/** Props für {@link WorkshopUeberblick}. */
type WorkshopUeberblickProps = {
    /** Beschreibung als HTML aus dem Rich-Text-Feld der DB */
    beschreibung?: string;
    lernziele: string[];
};

/**
 * Abschnitt „Überblick“ mit Beschreibung und – falls vorhanden – den Lernzielen.
 *
 * @param props - Siehe {@link WorkshopUeberblickProps}
 * @returns Den Überblick-Abschnitt
 */
export default function WorkshopUeberblick({ beschreibung, lernziele }: WorkshopUeberblickProps) {
    return (
        <Abschnitt id="ueberblick" kicker="Überblick" titel="Über den Workshop">

            {/* HTML kommt aus einem redaktionell gepflegten Rich-Text-Feld der DB, nicht von Nutzereingaben */}
            <div
                id="description"
                className="max-w-180 text-base leading-[1.65] text-foreground wrap-anywhere hyphens-auto"
                dangerouslySetInnerHTML={{
                    __html: beschreibung ?? "",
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
    );
}
