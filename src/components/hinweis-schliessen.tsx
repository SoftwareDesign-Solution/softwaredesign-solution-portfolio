"use client";

/**
 * @file hinweis-schliessen.tsx
 * @description Schließen-Button der Hinweisleiste: blendet sie aus und merkt sich das im Browser.
 * @module components/hinweis-schliessen
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { HINWEIS_AUS_KLASSE, HINWEIS_STORAGE_KEY } from "./hinweis-leiste-konstanten";

/**
 * Schließen-Button der Hinweisleiste. Speichert den Titel des Hinweises in localStorage,
 * damit derselbe Hinweis nicht wieder erscheint; ein neuer Titel wird wieder angezeigt.
 *
 * @param props.titel - Titel des aktuellen Hinweises
 * @returns Der Button
 */
export default function HinweisSchliessen({ titel }: { titel: string }) {

    const schliessen = () => {
        try {
            localStorage.setItem(HINWEIS_STORAGE_KEY, titel);
        } catch {
            // localStorage nicht verfügbar – Leiste bleibt dann nur bis zum Neuladen geschlossen
        }
        document.documentElement.classList.add(HINWEIS_AUS_KLASSE);
    };

    return (
        <button
            type="button"
            onClick={schliessen}
            aria-label="Hinweis schließen"
            className="absolute right-1 top-1/2 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center text-on-primary-muted transition-colors hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white md:right-9"
        >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
            </svg>
        </button>
    );
}
