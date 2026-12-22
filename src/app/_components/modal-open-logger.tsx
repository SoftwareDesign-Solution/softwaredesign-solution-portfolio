/**
 * @file modal-open-logger.tsx
 * @description Unsichtbare Komponente, die die Ereignisse „Modal geöffnet“,
 * „Termin ausgewählt“ und „Formular abgeschickt“ abonniert, anonym in der Datenbank
 * protokolliert und als Custom Events an Vercel Web Analytics meldet.
 * @module app/_components/modal-open-logger
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

import { logModalOpen } from "@/app/actions/log-modal-open";
import { logTerminSelection } from "@/app/actions/log-termin-selection";
import { onFormSubmitted, onModalOpened, onTerminSelected } from "@/lib/modal-events";

/** Der aktuell offene Vorgang, auf den sich eine Terminauswahl bezieht. */
interface AktuellerVorgang {
    vorgangId: string;
    workshopId: number;
    workshopSlug: string;
}

/**
 * Abonniert {@link onModalOpened}, {@link onTerminSelected} und {@link onFormSubmitted}.
 * Öffnen und Terminauswahl landen über Server Actions in der Datenbank; alle drei gehen
 * zusätzlich als Custom Event an Vercel Web Analytics (Trichter: geöffnet → Termin → abgeschickt).
 * Rendert nichts; wird einmal im Root-Layout eingebunden.
 *
 * Vercel erlaubt im Pro-Plan höchstens zwei Eigenschaften pro Event, daher jeweils nur
 * Workshop-Slug plus eine weitere Angabe.
 *
 * Pro geöffnetem Modal entsteht eine zufällige `vorgangId`. Sie lebt nur in diesem
 * Effekt (kein Cookie, kein localStorage) und verknüpft die Terminauswahl mit dem Aufruf,
 * ohne dass die Terminauswahl etwas von Workshop oder Vorgang wissen muss.
 *
 * @returns `null`
 */
export default function ModalOpenLogger() {

    useEffect(() => {
        let aktuell: AktuellerVorgang | null = null;

        const offModalOpened = onModalOpened(({ modal, pathname, vorausgewaehlterTerminId, workshopId, workshopSlug }) => {
            const vorgangId = crypto.randomUUID();
            const seite = pathname.startsWith("/workshops/") ? "detailseite" : "startseite";

            aktuell = { vorgangId, workshopId, workshopSlug };

            track("modal_opened", { modal, workshop: workshopSlug });

            // Fire-and-forget: Ein Fehler beim Protokollieren bleibt für Besucher unsichtbar
            logModalOpen({ modal, seite, vorgangId, workshopId }).catch(() => {});

            // Automatische Vorauswahl (genau ein buchbarer Termin) als solche kennzeichnen
            if (vorausgewaehlterTerminId !== null) {
                logTerminSelection({
                    terminId: vorausgewaehlterTerminId,
                    vorausgewaehlt: true,
                    vorgangId,
                    workshopId,
                }).catch(() => {});
            }
        });

        const offTerminSelected = onTerminSelected(({ terminId }) => {
            if (!aktuell) {
                return;
            }

            const { vorgangId, workshopId, workshopSlug } = aktuell;

            logTerminSelection({ terminId, vorausgewaehlt: false, vorgangId, workshopId }).catch(() => {});

            track("termin_selected", {
                termin: terminId === null ? "nach-absprache" : String(terminId),
                workshop: workshopSlug,
            });
        });

        const offFormSubmitted = onFormSubmitted(({ modal }) => {
            // Ohne vorher geöffnetes Modal fehlt der Workshop – dann nicht zählen
            if (!aktuell) {
                return;
            }

            track("form_submitted", { modal, workshop: aktuell.workshopSlug });
        });

        return () => {
            offFormSubmitted();
            offModalOpened();
            offTerminSelected();
        };
    }, []);

    return null;
}
