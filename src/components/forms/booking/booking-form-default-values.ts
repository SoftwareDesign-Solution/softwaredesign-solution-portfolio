/**
 * @file booking-form-default-values.ts
 * @description Initialwerte für das react-hook-form-Buchungsformular.
 * @module components/forms/booking/booking-form-default-values
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { type BookingFormInput } from "@/schemas/booking.schema";

/**
 * Liefert die leeren Initialwerte für das Buchungsformular (react-hook-form `defaultValues`).
 *
 * @param termin - Vorausgewählter Termin, z.B. aus {@link getPreselectedTermin}
 * @returns Die Default-Werte für {@link BookingFormInput}
 */
export function getBookingFormDefaultValues(
    termin: BookingFormInput["termin"] = null,
):
    BookingFormInput {
    return {
        abweichendeRechnungsadresse: false,
        adresse: {
            firma: "",
            ort: "",
            plz: "",
            strasse: "",
        },
        ansprechpartner: {
            anrede: "Keine Angabe",
            email: "",
            nachname: "",
            telefon: "",
            vorname: "",
        },
        gutscheinCode: "",
        nachricht: "",
        teilnehmer: [
            {
                email: "",
                nachname: "",
                vorname: "",
            },
        ],
        teilnehmerzahl: 1,
        termin,
        turnstile: {
            token: "",
        },
        webseite: "",
        consent: false,
    };
}