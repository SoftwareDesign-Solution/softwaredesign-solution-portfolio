/**
 * @file workshop-zielgruppe.tsx
 * @description Abschnitt „Zielgruppe“ der Workshop-Detailseite: Zielgruppe und Voraussetzungen.
 * @module app/workshops/[slug]/_components/workshop-zielgruppe
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Abschnitt from "@/components/abschnitt";

import HakenIcon from "./haken-icon";

/** Props für {@link WorkshopZielgruppe}. */
type WorkshopZielgruppeProps = {
    zielgruppe: string[];
    voraussetzungen: string[];
};

/**
 * Abschnitt „Zielgruppe“ mit je einer Karte für Zielgruppe und Voraussetzungen.
 * Leere Listen entfallen.
 *
 * @param props - Siehe {@link WorkshopZielgruppeProps}
 * @returns Den Zielgruppen-Abschnitt
 */
export default function WorkshopZielgruppe({ zielgruppe, voraussetzungen }: WorkshopZielgruppeProps) {
    const bloecke = [
        { titel: "Zielgruppe", punkte: zielgruppe },
        { titel: "Voraussetzungen", punkte: voraussetzungen },
    ].filter((block) => block.punkte.length > 0);

    return (
        <Abschnitt id="zielgruppe" kicker="Zielgruppe" titel="Für wen ist der Workshop geeignet?">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {bloecke.map((block) => (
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
    );
}
