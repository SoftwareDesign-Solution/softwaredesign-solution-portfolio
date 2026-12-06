/**
 * @file theme-script.tsx
 * @description Inline-Skript im <head>, das die Farbvariante vor dem ersten Rendern setzt.
 * @module app/_components/theme-script
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { THEME_STORAGE_KEY } from "@/lib/theme";

/*
 * Läuft synchron, bevor der Browser die Seite zeichnet – so blitzt die helle Variante nicht kurz auf.
 * Gespeicherte Wahl hat Vorrang, sonst gilt die Systemeinstellung; ohne gespeicherte Wahl folgt die
 * Seite auch späteren Wechseln der Systemeinstellung.
 */
const script = `(function () {
  var key = ${JSON.stringify(THEME_STORAGE_KEY)};
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  function stored() { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function apply(dark) {
    var root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
  }
  var value = stored();
  apply(value ? value === "dark" : media.matches);
  media.addEventListener("change", function (event) { if (!stored()) apply(event.matches); });
})();`;

/**
 * Rendert das Inline-Skript für den Dark Mode. Gehört in den <head> des Root-Layouts.
 *
 * @returns Das `<script>`-Element
 */
export default function ThemeScript() {
    return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
