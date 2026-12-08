/**
 * @file hinweis-leiste.tsx
 * @description Schmale Hinweisleiste über dem Header, z. B. für neue Workshop-Termine.
 * Der Inhalt kommt aus Umgebungsvariablen (siehe lib/hinweis.ts).
 * @module components/hinweis-leiste
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";

import { getHinweis } from "@/lib/hinweis";

import HinweisSchliessen from "./hinweis-schliessen";

/**
 * Hinweisleiste über dem Header. Rendert nichts, wenn kein Hinweis gesetzt ist.
 * Ist der Hinweis abgelaufen oder weggeklickt, setzt hinweis-script.tsx im <head> die Klasse
 * "hinweis-aus" auf <html>, und die Leiste bleibt per CSS unsichtbar – ohne Aufblitzen.
 *
 * @returns Die Hinweisleiste oder `null`
 */
export default function HinweisLeiste() {

    const hinweis = getHinweis();
    if (!hinweis) return null;

    return (
        // in-[.hinweis-aus]:hidden – Klassenname siehe HINWEIS_AUS_KLASSE
        <div
            role="region"
            aria-label="Hinweis"
            className="border-b border-primary-950 bg-primary-950 text-sm text-white in-[.hinweis-aus]:hidden dark:border-border"
        >
            <div className="relative flex min-h-11 flex-wrap items-center justify-center gap-x-4 gap-y-0.5 py-2 pl-5 pr-14 text-center leading-snug md:px-24">
                <p className="m-0">
                    <strong className="font-semibold">{hinweis.titel}</strong>
                    {hinweis.text && (
                        <span className="hidden text-on-primary-muted md:inline"> — {hinweis.text}</span>
                    )}
                </p>
                {hinweis.linkHref && (
                    <Link
                        href={hinweis.linkHref}
                        className="font-semibold text-white underline underline-offset-3 hover:text-on-primary-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        {hinweis.linkText} →
                    </Link>
                )}
                <HinweisSchliessen titel={hinweis.titel} />
            </div>
        </div>
    );
}
