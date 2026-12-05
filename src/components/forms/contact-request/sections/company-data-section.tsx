/**
 * @file company-data-section.tsx
 * @description Formular-Abschnitt des Kontaktformulars für Unternehmensdaten
 * (Firmenadresse, Webseite, Bestandskunden-Checkbox).
 * @module components/forms/contact-request/sections/company-data-section
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { useFormContext } from "react-hook-form";

import { type ContactRequestFormData } from "@/schemas/contact-request.schema";

import AddressFields from "../../shared/address-fields";
import Label from "../../shared/label";
import SectionHeading from "../../shared/section-heading";
import TextField from "../../shared/text-field";

/**
 * Formular-Abschnitt des Kontaktformulars für Unternehmensdaten (Firmenadresse,
 * optionale Webseite, Bestandskunden-Checkbox).
 *
 * @returns Den Formular-Abschnitt
 */
export default function CompanyDataSection() {
    const { register } =
        useFormContext<ContactRequestFormData>();

    return (
        <section>
            <SectionHeading num="04" title="Unternehmen" />

            <p className="-mt-2 mb-3.5 text-sm leading-[1.55] text-foreground">
                Für Angebot, Rechnung und eine mögliche Verschwiegenheitsvereinbarung.
            </p>

            <AddressFields name="adresse" />

            <div className="mb-4">
                <Label>Webseite (optional)</Label>

                <TextField
                    type="url"
                    {...register("webseite")}
                />
            </div>

            <label className="flex cursor-pointer select-none items-start gap-2.5 text-[13.5px] leading-[1.55] text-foreground">
                <input
                    className="mt-0.5 h-4 w-4 accent-primary-700"
                    type="checkbox"
                    {...register("bereitsKunde")}
                />

                <span>Sind Sie bereits Kunde bei mir?</span>
            </label>
        </section>
    );
}