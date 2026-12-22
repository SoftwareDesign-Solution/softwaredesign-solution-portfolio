/**
 * @file modal-aufruf.schema.ts
 * @description Zod-Schema für das Protokollieren eines geöffneten Workshop-Modals.
 * @module schemas/modal-aufruf
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { z } from "zod";

/** Eingaben für {@link logModalOpen}: welches Modal, für welchen Workshop, von welcher Seite. */
export const logModalOpenSchema = z.object({
    /** Entspricht dem `ModalName` aus lib/modal-events. */
    modal: z.enum(["booking", "notification-signup", "quote-request"]),
    /** Seite, auf der der Button geklickt wurde. */
    seite: z.enum(["detailseite", "startseite"]),
    /** Zufällige ID dieses Modal-Aufrufs, verknüpft ihn mit späteren Terminauswahlen. */
    vorgangId: z.uuid(),
    workshopId: z.number().int().positive(),
});

/** Validierte Eingaben für {@link logModalOpen}. */
export type LogModalOpenData = z.infer<typeof logModalOpenSchema>;
