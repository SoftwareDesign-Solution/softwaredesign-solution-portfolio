"use client";

/**
 * @file use-is-dark-mode.ts
 * @description Hook, der meldet, ob der Dark Mode gerade aktiv ist (Klasse "dark" auf <html>).
 * @module lib/use-is-dark-mode
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { useSyncExternalStore } from "react";

/** Meldet Änderungen an der Klasse von <html>. */
function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributeFilter: ["class"], attributes: true });
    return () => observer.disconnect();
}

/**
 * Liefert, ob der Dark Mode gerade aktiv ist, und aktualisiert sich bei jedem Umschalten.
 * Auf dem Server immer `false`, weil die Variante erst im Browser feststeht.
 *
 * @returns `true`, wenn <html> die Klasse "dark" trägt
 */
export function useIsDarkMode() {
    return useSyncExternalStore(
        subscribe,
        () => document.documentElement.classList.contains("dark"),
        () => false,
    );
}
