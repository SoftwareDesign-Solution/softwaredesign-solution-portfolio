/**
 * @file get-preselected-termin.ts
 * @description Ermittelt den Termin, der in Buchungs- und Angebotsformular vorausgewählt wird.
 * @module utils/get-preselected-termin
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { Termin } from "@/types/termin";

/**
 * Liefert den Formularwert für `termin`, wenn genau ein Termin buchbar ist
 * (aktiv und nicht ausgebucht). Bei mehreren Terminen soll bewusst gewählt
 * werden, deshalb gibt es dann keine Vorauswahl.
 *
 * @param termine - Termine eines Workshops
 * @returns `{ id, datumVon, datumBis }` des einzigen buchbaren Termins oder `null`
 */
export function getPreselectedTermin(termine?: Termin[]) {
    const buchbar = termine?.filter((termin) => termin.active && termin.status !== "ausgebucht") ?? [];

    if (buchbar.length !== 1) {
        return null;
    }

    const [termin] = buchbar;

    return {
        id: termin.id,
        datumVon: termin.datumVon,
        datumBis: termin.datumBis,
    };
}
