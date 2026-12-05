/**
 * @file request-type-section.tsx
 * @description Formular-Abschnitt des Kontaktformulars zur Auswahl der Anfrage-Art
 * (Projekt, Workshop & Schulung, Beratung) als Radio-Karten.
 * @module components/forms/contact-request/sections/request-type-section
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { useFormContext, useWatch } from "react-hook-form";

import { type ContactRequestFormData } from "@/schemas/contact-request.schema";

import SectionHeading from "../../shared/section-heading";

/** Eine auswählbare Anfrage-Art mit Kurzbeschreibung. */
type Option = {
    value: ContactRequestFormData["anfrageArt"];
    label: string;
    description: string;
};

// Reihenfolge der Karten; Werte müssen ANFRAGE_ARTEN aus contact-request.schema.ts entsprechen
const OPTIONS: Option[] = [
    { value: "projekt", label: "Projekt", description: "Web-, .NET- oder App-Entwicklung" },
    { value: "workshop", label: "Workshop & Schulung", description: "Inhouse, remote oder vor Ort" },
    { value: "beratung", label: "Beratung", description: "SAP Business One, Architektur, Code-Review" },
];

/**
 * Auswahl der Anfrage-Art als echte Radio-Buttons (per Tastatur bedienbar), optisch als Karten.
 * Die Auswahl steuert im Formular den Beispieltext der Beschreibung und die Button-Beschriftung.
 *
 * @returns Den Formular-Abschnitt
 */
export default function RequestTypeSection() {
    const { control, register } = useFormContext<ContactRequestFormData>();

    const selected = useWatch({ control, name: "anfrageArt" });

    return (
        <fieldset className="m-0 min-w-0 border-0 p-0">
            <legend className="contents">
                <SectionHeading num="01" title="Worum geht es?" />
            </legend>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {OPTIONS.map((option) => {
                    const checked = selected === option.value;

                    return (
                        <label
                            key={option.value}
                            className={`flex cursor-pointer flex-col gap-1 rounded-lg border p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary-700 ${
                                checked
                                    ? "border-primary-700 bg-primary-50"
                                    : "border-border bg-white hover:border-border-strong"
                            }`}
                        >
                            <span className="flex items-center gap-2.5">
                                <input
                                    className="h-4 w-4 accent-primary-700"
                                    type="radio"
                                    value={option.value}
                                    {...register("anfrageArt")}
                                />
                                <span className={`text-[15px] ${checked ? "font-bold text-primary-900" : "font-semibold text-foreground"}`}>
                                    {option.label}
                                </span>
                            </span>
                            <span className="pl-6.5 text-[13px] leading-[1.45] text-muted">{option.description}</span>
                        </label>
                    );
                })}
            </div>
        </fieldset>
    );
}
