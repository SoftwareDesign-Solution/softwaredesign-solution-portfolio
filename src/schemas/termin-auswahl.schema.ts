/**
 * @file termin-auswahl.schema.ts
 * @description Zod-Schema für das Protokollieren einer Terminauswahl im Modal.
 * @module schemas/termin-auswahl
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { z } from "zod";

/** Eingaben für {@link logTerminSelection}. */
export const logTerminSelectionSchema = z.object({
    /** ID des gewählten Termins oder `null` bei „Termin nach Absprache“. */
    terminId: z.number().int().positive().nullable(),
    /** `true` = automatische Vorauswahl beim Öffnen, `false` = aktive Wahl im Formular. */
    vorausgewaehlt: z.boolean(),
    /** ID des Modal-Aufrufs, in dem gewählt wurde. */
    vorgangId: z.uuid(),
    workshopId: z.number().int().positive(),
});

/** Validierte Eingaben für {@link logTerminSelection}. */
export type LogTerminSelectionData = z.infer<typeof logTerminSelectionSchema>;
