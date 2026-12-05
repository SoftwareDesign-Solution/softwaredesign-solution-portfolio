/**
 * @file request-description-section.tsx
 * @description Formular-Abschnitt des Kontaktformulars für die freie Nachricht
 * inkl. Live-Zeichenzähler.
 * @module components/forms/contact-request/sections/request-description-section
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import {
    useFormContext,
    useWatch,
} from "react-hook-form";

import { type ContactRequestFormData } from "@/schemas/contact-request.schema";

import SectionHeading from "../../shared/section-heading";

// Muss mit MAX_MESSAGE_LENGTH aus contact-request.schema.ts übereinstimmen
const MAX_MESSAGE_LENGTH = 4_000;

// Beispieltext je Anfrage-Art, damit klar ist, welche Angaben hilfreich sind
const PLATZHALTER: Record<ContactRequestFormData["anfrageArt"], string> = {
    beratung: "z. B. Wir suchen Unterstützung beim Customizing von SAP Business One …",
    projekt: "z. B. Wir möchten eine Excel-Lösung durch eine Webanwendung ablösen …",
    workshop: "z. B. Vue.js-Schulung für 6 Entwickler mit JavaScript-Vorkenntnissen, gern im ersten Quartal …",
};

/**
 * Formular-Abschnitt des Kontaktformulars für die freie Nachricht, inklusive
 * Live-Zeichenzähler und Mindestlängen-Hinweis.
 *
 * @returns Den Formular-Abschnitt
 */
export default function RequestDescriptionSection() {
    const {
        control,
        formState: {
            errors,
        },
        register,
    } = useFormContext<ContactRequestFormData>();

    const message =
        useWatch({
            control,
            name: "nachricht",
        }) ?? "";

    const anfrageArt = useWatch({
        control,
        name: "anfrageArt",
    });

    return (
        <section>
            <SectionHeading num="02" title="Ihr Anliegen" />

            <p className="-mt-2 mb-3.5 text-sm leading-[1.55] text-foreground">
                Beschreiben Sie kurz Ausgangslage, Ziel und gewünschten Zeitrahmen.
            </p>

            <textarea
                aria-label="Beschreibung Ihres Anliegens"
                placeholder={PLATZHALTER[anfrageArt] ?? PLATZHALTER.projekt}
                className="min-h-45 w-full resize-y rounded-md border border-border bg-white px-3 py-2.5 text-sm leading-[1.55] text-foreground outline-none transition focus:border-primary-700 focus:ring-2 focus:ring-primary-100"
                maxLength={MAX_MESSAGE_LENGTH}
                {...register("nachricht")}
            />

            <div className="mt-2.5 flex items-center justify-between text-xs text-muted">
                <span>
                    {errors.nachricht?.message ? (
                        <span className="text-error-700">
                            {errors.nachricht.message}
                        </span>
                    ) : (
                        "Mindestens 20 Zeichen."
                    )}
                </span>

                <span className="font-mono">
                    {message.length} / {MAX_MESSAGE_LENGTH}
                </span>
            </div>
        </section>
    );
}