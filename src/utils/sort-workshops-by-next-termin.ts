/**
 * @file sort-workshops-by-next-termin.ts
 * @description Sortiert Workshops so, dass buchbare Termine zuerst erscheinen.
 * @module utils/sort-workshops-by-next-termin
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { Workshop } from "@/types/workshop";

import { findNextTermin } from "./find-next-termin";

/**
 * Sortiert Workshops mit einem buchbaren Termin nach dessen Startdatum nach vorn.
 * Workshops ohne buchbaren Termin („Termin nach Absprache“ oder ausgebucht) folgen
 * danach in ihrer bisherigen, redaktionellen Reihenfolge aus `getWorkshops`.
 *
 * Wer auf der Startseite einen offenen Termin sucht, soll ihn ganz oben finden und
 * nicht erst an Workshops vorbeiscrollen, die nur auf Anfrage stattfinden.
 *
 * @param workshops - Workshops in redaktioneller Reihenfolge
 * @returns Neues, sortiertes Array; das Original bleibt unverändert
 */
export function sortWorkshopsByNextTermin(workshops: Workshop[]): Workshop[] {
    const startzeit = (workshop: Workshop): number | null => {
        const termin = findNextTermin(workshop.termine);

        return termin ? new Date(termin.datumVon).getTime() : null;
    };

    // Array.prototype.sort ist stabil: Gleichrangige behalten ihre bisherige Reihenfolge
    return [...workshops].sort((a, b) => {
        const startA = startzeit(a);
        const startB = startzeit(b);

        if (startA === null && startB === null) {
            return 0;
        }

        if (startA === null) {
            return 1;
        }

        if (startB === null) {
            return -1;
        }

        return startA - startB;
    });
}
