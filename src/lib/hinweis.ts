/**
 * @file hinweis.ts
 * @description Liest den Hinweis für die Leiste über dem Header aus Umgebungsvariablen.
 * So lässt sich der Hinweis in Vercel ändern oder abschalten, ohne Code zu committen
 * (danach ist ein Redeploy nötig, weil die Seiten statisch gebaut werden).
 * @module lib/hinweis
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

/** Ein Hinweis für die Leiste über dem Header. */
export type Hinweis = {
    /** Hervorgehobene Aussage, z. B. "Workshop-Termine für das erste Halbjahr 2027 sind online". */
    titel: string;
    /** Optionaler Zusatz nach dem Titel (ab Tablet-Breite sichtbar). */
    text?: string;
    /** Ziel des Links, z. B. "/#workshops". */
    linkHref?: string;
    /** Linktext, z. B. "Termine ansehen". */
    linkText: string;
    /** Letzter Tag der Anzeige im Format JJJJ-MM-TT; danach blendet sich die Leiste im Browser aus. */
    bis?: string;
};

/** Liest eine Umgebungsvariable und liefert `undefined` statt eines leeren Strings. */
const env = (name: string) => process.env[name]?.trim() || undefined;

/**
 * Liefert den aktuellen Hinweis oder `null`, wenn `HINWEIS_TITEL` nicht gesetzt ist.
 *
 * Umgebungsvariablen: `HINWEIS_TITEL` (Pflicht, schaltet die Leiste ein), `HINWEIS_TEXT`,
 * `HINWEIS_LINK`, `HINWEIS_LINK_TEXT` und `HINWEIS_BIS`.
 *
 * @returns Der Hinweis oder `null`
 */
export function getHinweis(): Hinweis | null {
    const titel = env("HINWEIS_TITEL");
    if (!titel) return null;

    return {
        titel,
        text: env("HINWEIS_TEXT"),
        linkHref: env("HINWEIS_LINK"),
        linkText: env("HINWEIS_LINK_TEXT") ?? "Mehr erfahren",
        bis: env("HINWEIS_BIS"),
    };
}
