/**
 * @file hinweis-leiste-konstanten.ts
 * @description Gemeinsame Konstanten der Hinweisleiste. Bewusst ohne "use client", weil sie
 * sowohl im Server-Component hinweis-script.tsx als auch im Client-Button gebraucht werden.
 * @module components/hinweis-leiste-konstanten
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

/**
 * Klasse auf <html>, die die Leiste ausblendet. Gesetzt vom Skript im <head> (hinweis-script.tsx)
 * und vom Schließen-Button. Die Leiste reagiert darauf mit `in-[.hinweis-aus]:hidden` –
 * bei einer Umbenennung dort mit anpassen (Tailwind braucht den Klassennamen wörtlich).
 */
export const HINWEIS_AUS_KLASSE = "hinweis-aus";

/** Schlüssel in localStorage; der Wert ist der Titel des weggeklickten Hinweises. */
export const HINWEIS_STORAGE_KEY = "hinweis-geschlossen";
