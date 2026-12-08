/**
 * @file workshop-faq-abschnitt.tsx
 * @description Abschnitt „FAQ“ der Workshop-Detailseite mit Link zur Anfrage.
 * @module app/workshops/[slug]/_components/workshop-faq-abschnitt
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";

import Abschnitt from "@/components/abschnitt";
import FaqListe from "@/components/faq-liste";
import { WORKSHOP_FAQ } from "@/data/workshop-faq";

/**
 * Abschnitt „FAQ“ – vorerst nur allgemeine Fragen aus data/workshop-faq.ts.
 *
 * @returns Den FAQ-Abschnitt
 */
export default function WorkshopFaqAbschnitt() {
    return (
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
    );
}
