/**
 * @file find-next-termin.ts
 * @description Ermittelt den nächsten noch buchbaren Termin eines Workshops.
 * @module utils/find-next-termin
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { Termin } from "@/types/termin";

/**
 * Liefert den ersten Termin, der nicht ausgebucht ist. Die Termine kommen aus
 * `getWorkshop`/`getWorkshops` bereits nach `datum_von` sortiert.
 *
 * @param termine - Termine eines Workshops
 * @returns Den nächsten buchbaren Termin oder `undefined`, wenn es keinen gibt
 */
export function findNextTermin(termine?: Termin[]): Termin | undefined {
    return termine?.find((termin) => termin.status !== "ausgebucht");
}
