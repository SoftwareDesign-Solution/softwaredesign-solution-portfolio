/**
 * @file trainer-profil.tsx
 * @description Abschnitt „Trainer“ der Workshop-Detailseite: Kurzprofil mit Initialen-Avatar.
 * @module app/workshops/[slug]/_components/trainer-profil
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Abschnitt from "@/components/abschnitt";
import { Trainer } from "@/types/trainer";

/**
 * Abschnitt „Trainer“ mit Name, Titel und Kurzbiografie.
 *
 * @param props.trainer - Der Trainer des Workshops
 * @returns Den Trainer-Abschnitt
 */
export default function TrainerProfil({ trainer }: { trainer: Trainer }) {

    // Initialen als Platzhalter, solange kein Trainer-Foto eingebunden ist
    const initialen = trainer.name
        .split(" ")
        .map((teil) => teil.charAt(0))
        .join("")
        .slice(0, 2);

    return (
        <Abschnitt id="trainer" kicker="Referent" titel="Über den Trainer">
            <div className="flex flex-wrap items-start gap-7 rounded-xl border border-border bg-card p-7">

                <div aria-hidden="true" className="flex size-24 shrink-0 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-900">
                    {initialen}
                </div>

                <div className="min-w-0 flex-[1_1_320px]">
                    <h3 className="text-[22px] font-bold tracking-[-0.5px] text-foreground wrap-anywhere">
                        {trainer.name}
                    </h3>
                    <div className="mt-1 text-[13px] text-muted wrap-anywhere">
                        {trainer.titel}
                    </div>
                    <p className="mt-3.5 max-w-180 whitespace-pre-line text-[15px] leading-[1.65] text-foreground wrap-anywhere hyphens-auto">
                        {trainer.bio}
                    </p>
                </div>

            </div>
        </Abschnitt>
    );
}
