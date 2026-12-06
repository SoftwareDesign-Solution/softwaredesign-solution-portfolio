/**
 * @file theme.ts
 * @description Gemeinsame Konstanten und Hilfsfunktionen für den Dark Mode (Klasse "dark" auf <html>).
 * @module lib/theme
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

// Bewusst ohne "use client" und ohne React-Hooks: THEME_STORAGE_KEY wird auch im Server-Component
// theme-script.tsx gebraucht. Der Hook liegt deshalb in use-is-dark-mode.ts.
// applyTheme nur in Client-Komponenten aufrufen.

/** Schlüssel in localStorage für die gewählte Variante ("light" | "dark"). Ohne Eintrag gilt die Systemeinstellung. */
export const THEME_STORAGE_KEY = "theme";

/** Mögliche Farbvarianten. */
export type Theme = "light" | "dark";

/**
 * Setzt die Farbvariante auf <html> und merkt sie sich in localStorage.
 *
 * @param theme - Die neue Variante
 */
export function applyTheme(theme: Theme) {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
        // localStorage nicht verfügbar (z.B. privater Modus) – Variante gilt dann nur bis zum Neuladen
    }
}
