/**
 * @file modal-events.ts
 * @description Kleiner, typisierter Event-Bus für die Workshop-Modals. Sender (ModalProvider,
 * Terminauswahl) melden hier Ereignisse; beliebige Komponenten können sie abonnieren.
 * @module lib/modal-events
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

/** Die Workshop-Modals, die über den ModalProvider geöffnet werden. */
export type ModalName = "booking" | "notification-signup" | "quote-request";

/** Nutzdaten des Ereignisses „Modal geöffnet“. */
export interface ModalOpenedDetail {
    /** Welches Modal geöffnet wurde. */
    modal: ModalName;
    /** ID des Workshops, für den das Modal geöffnet wurde. */
    workshopId: number;
    /** Slug des Workshops, z. B. `nx-workspaces`; lesbarer Schlüssel für die Web Analytics. */
    workshopSlug: string;
    /** Pfad der Seite, auf der der Button geklickt wurde, z. B. `/workshops/react-basics`. */
    pathname: string;
    /**
     * Termin, den das Formular beim Öffnen automatisch vorauswählt (genau ein buchbarer
     * Termin), sonst `null`. Siehe `getPreselectedTermin`.
     */
    vorausgewaehlterTerminId: number | null;
}

/** Nutzdaten des Ereignisses „Termin ausgewählt“. */
export interface TerminSelectedDetail {
    /** ID des gewählten Termins oder `null` bei „Termin nach Absprache“. */
    terminId: number | null;
}

/** Nutzdaten des Ereignisses „Formular erfolgreich abgeschickt“. */
export interface FormSubmittedDetail {
    /** Aus welchem Modal das Formular abgeschickt wurde. */
    modal: ModalName;
    /** ID des Workshops, für den das Formular abgeschickt wurde. */
    workshopId: number;
}

/** Alle Ereignisse des Busses mit ihren Nutzdaten; Grundlage für die Typprüfung. */
interface ModalEventMap {
    "form-submitted": FormSubmittedDetail;
    "modal-opened": ModalOpenedDetail;
    "termin-selected": TerminSelectedDetail;
}

// Eigenes EventTarget statt `window`: Die Ereignisse bleiben unter uns, kollidieren nicht
// mit fremden Skripten, und Sender und Abonnenten kennen sich gegenseitig nicht.
const modalEvents = new EventTarget();

/** Löst ein Ereignis aus; Name und Nutzdaten werden über {@link ModalEventMap} geprüft. */
function emit<K extends keyof ModalEventMap>(type: K, detail: ModalEventMap[K]): void {
    modalEvents.dispatchEvent(new CustomEvent(type, { detail }));
}

/** Abonniert ein Ereignis und liefert die Abmelde-Funktion zurück. */
function on<K extends keyof ModalEventMap>(type: K, handler: (detail: ModalEventMap[K]) => void): () => void {
    const listener = (event: Event) => handler((event as CustomEvent<ModalEventMap[K]>).detail);

    modalEvents.addEventListener(type, listener);

    return () => modalEvents.removeEventListener(type, listener);
}

/**
 * Meldet, dass ein Workshop-Modal geöffnet wurde.
 *
 * @param detail - Siehe {@link ModalOpenedDetail}
 */
export function emitModalOpened(detail: ModalOpenedDetail): void {
    emit("modal-opened", detail);
}

/**
 * Abonniert das Ereignis „Modal geöffnet“.
 *
 * @param handler - Wird bei jedem geöffneten Modal aufgerufen
 * @returns Funktion zum Abmelden, passend als Cleanup eines `useEffect`
 */
export function onModalOpened(handler: (detail: ModalOpenedDetail) => void): () => void {
    return on("modal-opened", handler);
}

/**
 * Meldet, dass in der Terminauswahl aktiv ein Termin (oder „nach Absprache“) gewählt wurde.
 * Eine automatische Vorauswahl löst das Ereignis bewusst nicht aus.
 *
 * @param detail - Siehe {@link TerminSelectedDetail}
 */
export function emitTerminSelected(detail: TerminSelectedDetail): void {
    emit("termin-selected", detail);
}

/**
 * Abonniert das Ereignis „Termin ausgewählt“.
 *
 * @param handler - Wird bei jeder aktiven Terminauswahl aufgerufen
 * @returns Funktion zum Abmelden, passend als Cleanup eines `useEffect`
 */
export function onTerminSelected(handler: (detail: TerminSelectedDetail) => void): () => void {
    return on("termin-selected", handler);
}

/**
 * Meldet, dass ein Formular in einem Workshop-Modal erfolgreich abgeschickt wurde.
 * Fehlgeschlagene Versuche lösen das Ereignis nicht aus.
 *
 * @param detail - Siehe {@link FormSubmittedDetail}
 */
export function emitFormSubmitted(detail: FormSubmittedDetail): void {
    emit("form-submitted", detail);
}

/**
 * Abonniert das Ereignis „Formular erfolgreich abgeschickt“.
 *
 * @param handler - Wird bei jedem erfolgreich abgeschickten Formular aufgerufen
 * @returns Funktion zum Abmelden, passend als Cleanup eines `useEffect`
 */
export function onFormSubmitted(handler: (detail: FormSubmittedDetail) => void): () => void {
    return on("form-submitted", handler);
}
