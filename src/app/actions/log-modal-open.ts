/**
 * @file log-modal-open.ts
 * @description Server Action, die anonym protokolliert, dass ein Workshop-Modal
 * (Buchung, Angebot, Benachrichtigung) geöffnet wurde.
 * @module app/actions/log-modal-open
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

"use server";

import { db } from "@/lib/db";
import { type LogModalOpenData, logModalOpenSchema } from "@/schemas/modal-aufruf.schema";

/** Fachliche Bezeichnung des Modals in der Tabelle `modal_aufruf`. */
const MODAL_BEZEICHNUNG: Record<LogModalOpenData["modal"], string> = {
    "booking": "buchung",
    "notification-signup": "benachrichtigung",
    "quote-request": "angebot",
};

/**
 * Protokolliert das Öffnen eines Workshop-Modals in `modal_aufruf`.
 *
 * Abweichend vom üblichen Ablauf schreibender Actions gibt es hier kein Turnstile:
 * Das Token entsteht erst im geöffneten Formular, der Klick davor lässt sich nicht
 * absichern. Gespeichert wird nur, wenn der Workshop existiert und aktiv ist. So
 * landen keine beliebigen IDs in der Tabelle.
 *
 * Die Action wirft nie, denn ein Fehler beim Protokollieren darf das Modal nicht
 * blockieren. Es werden keine personenbezogenen Daten gespeichert (keine IP).
 *
 * @param data - Modal, Seite und Workshop-ID, gegen {@link logModalOpenSchema} validiert
 */
export async function logModalOpen(data: LogModalOpenData): Promise<void> {

    // Server Actions sind auch ohne UI aufrufbar, daher serverseitig erneut validieren
    const result = logModalOpenSchema.safeParse(data);

    if (!result.success) {
        return;
    }

    const { modal, seite, vorgangId, workshopId } = result.data;

    try {
        // INSERT … SELECT: schreibt nur, wenn es einen aktiven Workshop mit dieser ID gibt
        await db`
            INSERT INTO modal_aufruf (workshop_id, modal, seite, vorgang_id)
            SELECT id, ${MODAL_BEZEICHNUNG[modal]}, ${seite}, ${vorgangId}
            FROM workshop
            WHERE id = ${workshopId} AND active = TRUE
        `;
    } catch (error) {
        console.error("Failed to log modal open:", error);
    }

}
