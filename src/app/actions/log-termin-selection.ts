/**
 * @file log-termin-selection.ts
 * @description Server Action, die anonym protokolliert, welcher Termin in einem
 * Workshop-Modal ausgewählt wurde, auch wenn das Formular nie abgesendet wird.
 * @module app/actions/log-termin-selection
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

"use server";

import { db } from "@/lib/db";
import { type LogTerminSelectionData, logTerminSelectionSchema } from "@/schemas/termin-auswahl.schema";

/**
 * Protokolliert eine Terminauswahl in `termin_auswahl`.
 *
 * Datum und Zugehörigkeit des Termins kommen frisch aus der DB, nie vom Client:
 * Gespeichert wird nur, wenn der Termin aktiv ist und zum aktiven Workshop gehört.
 * Wie bei {@link logModalOpen} gibt es kein Turnstile und die Action wirft nie.
 *
 * @param data - Vorgang, Workshop und Termin, gegen {@link logTerminSelectionSchema} validiert
 */
export async function logTerminSelection(data: LogTerminSelectionData): Promise<void> {

    // Server Actions sind auch ohne UI aufrufbar, daher serverseitig erneut validieren
    const result = logTerminSelectionSchema.safeParse(data);

    if (!result.success) {
        return;
    }

    const { terminId, vorausgewaehlt, vorgangId, workshopId } = result.data;

    try {
        if (terminId === null) {
            // „Termin nach Absprache“
            await db`
                INSERT INTO termin_auswahl (vorgang_id, workshop_id, nach_absprache)
                SELECT ${vorgangId}, id, TRUE
                FROM workshop
                WHERE id = ${workshopId} AND active = TRUE
            `;
            return;
        }

        // Konkreter Termin: Daten aus "termin" übernehmen, nicht vom Client
        await db`
            INSERT INTO termin_auswahl (vorgang_id, workshop_id, termin_id, datum_von, datum_bis, vorausgewaehlt)
            SELECT ${vorgangId}, t.workshop_id, t.id, t.datum_von, t.datum_bis, ${vorausgewaehlt}
            FROM termin t
            INNER JOIN workshop w ON w.id = t.workshop_id
            WHERE t.id = ${terminId}
              AND t.workshop_id = ${workshopId}
              AND t.active = TRUE
              AND w.active = TRUE
        `;
    } catch (error) {
        console.error("Failed to log termin selection:", error);
    }

}
