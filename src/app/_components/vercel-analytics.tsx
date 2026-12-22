/**
 * @file vercel-analytics.tsx
 * @description Bindet Vercel Web Analytics ein und zählt eigene Aufrufe nicht mit.
 * @module app/_components/vercel-analytics
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

"use client";

import { Analytics } from "@vercel/analytics/next";

/**
 * Vercel Web Analytics als Client-Komponente: `beforeSend` ist eine Funktion und kann
 * nicht aus dem Root-Layout (Server Component) übergeben werden. Ist im Browser
 * `localStorage.setItem("sds-analytics-aus", "1")` gesetzt, werden Seitenaufrufe und
 * Custom Events verworfen.
 *
 * @returns Die Analytics-Komponente
 */
export default function VercelAnalytics() {
    return (
        <Analytics
            beforeSend={(event) => {
                if (typeof window !== "undefined" && localStorage.getItem("sds-analytics-aus") === "1") {
                    return null;
                }
                return event;
            }}
        />
    );
}
