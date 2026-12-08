/**
 * @file hinweis-script.tsx
 * @description Inline-Skript für den <head>: blendet die Hinweisleiste vor dem ersten Zeichnen aus,
 * wenn der Hinweis abgelaufen ist oder der Besucher ihn weggeklickt hat.
 * @module components/hinweis-script
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { getHinweis } from "@/lib/hinweis";

import { HINWEIS_AUS_KLASSE, HINWEIS_STORAGE_KEY } from "./hinweis-leiste-konstanten";

/**
 * Setzt die Klasse "hinweis-aus" auf <html>, wenn `HINWEIS_BIS` überschritten ist oder in
 * localStorage der Titel des aktuellen Hinweises als weggeklickt gespeichert ist.
 * Läuft im Browser, weil die Seiten statisch gebaut werden. Wie ThemeScript im <head>,
 * damit React das Skript nicht selbst rendern muss.
 *
 * @returns Das Skript-Element oder `null`, wenn kein Hinweis gesetzt ist
 */
export default function HinweisScript() {

    const hinweis = getHinweis();
    if (!hinweis) return null;

    const skript = `(function(){try{var bis=${JSON.stringify(hinweis.bis ?? null)};var abgelaufen=bis&&Date.now()>new Date(bis+"T23:59:59").getTime();if(abgelaufen||localStorage.getItem(${JSON.stringify(HINWEIS_STORAGE_KEY)})===${JSON.stringify(hinweis.titel)})document.documentElement.classList.add(${JSON.stringify(HINWEIS_AUS_KLASSE)});}catch(_){}})();`;

    return <script dangerouslySetInnerHTML={{ __html: skript }} />;
}
