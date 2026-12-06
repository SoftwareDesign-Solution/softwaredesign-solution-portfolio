/**
 * @file theme-toggle.tsx
 * @description Umschalter zwischen heller und dunkler Darstellung (Sonne/Mond-Icon).
 * @module app/_components/theme-toggle
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

"use client";

import { applyTheme } from "@/lib/theme";
import { useIsDarkMode } from "@/lib/use-is-dark-mode";

/** Props für {@link ThemeToggle}. */
interface ThemeToggleProps {
    /** Zusätzliche Klassen, z.B. für die Position im mobilen Menü. */
    className?: string;
}

/**
 * Runder Icon-Button, der zwischen hell und dunkel wechselt und die Wahl speichert.
 * Die Icons werden per CSS (`dark:`) umgeschaltet, damit Server- und Client-Rendering übereinstimmen.
 *
 * @param props - Siehe {@link ThemeToggleProps}
 * @returns Der Umschalter
 */
export default function ThemeToggle({ className = "" }: ThemeToggleProps) {

    const isDark = useIsDarkMode();

    return (
        <button
            type="button"
            onClick={() => applyTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Zu hellem Design wechseln" : "Zu dunklem Design wechseln"}
            title={isDark ? "Helles Design" : "Dunkles Design"}
            className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 ${className}`}
        >
            {/* Mond: im hellen Modus sichtbar */}
            <svg aria-hidden="true" className="size-4.5 dark:hidden" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
            {/* Sonne: im Dark Mode sichtbar */}
            <svg aria-hidden="true" className="hidden size-4.5 dark:block" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
        </button>
    );
}
