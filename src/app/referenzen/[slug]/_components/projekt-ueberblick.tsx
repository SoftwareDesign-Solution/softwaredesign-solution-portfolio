/**
 * @file projekt-ueberblick.tsx
 * @description Überblick oben auf der Referenz-Detailseite: Kicker, Überschrift, Fließtext
 * und optional eine Karte mit den Funktionen des Projekts.
 * @module app/referenzen/[slug]/_components/projekt-ueberblick
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { ReferenzUeberblick } from "@/types/referenz";

import Kicker from "@/components/kicker";

/** Props für {@link ProjektUeberblick}. */
interface ProjektUeberblickProps {
  ueberblick: ReferenzUeberblick;
}

/**
 * Text links, Funktionsliste rechts; ohne Funktionen nimmt der Text die volle Breite.
 *
 * @param props - Siehe {@link ProjektUeberblickProps}
 * @returns Der Überblick
 */
export default function ProjektUeberblick({ ueberblick }: ProjektUeberblickProps) {
  const { titel, absaetze, funktionen } = ueberblick;

  return (
    <section aria-labelledby="ueberblick-titel" className="flex flex-wrap gap-x-14 gap-y-8">

      <div className="min-w-0 max-w-170 flex-[999_1_480px]">
        <Kicker>Projekt</Kicker>
        <h2 id="ueberblick-titel" className="mb-5 text-[30px] font-bold leading-[1.15] tracking-[-0.8px] text-foreground">
          {titel}
        </h2>
        {absaetze.map((absatz) => (
          <p key={absatz} className="mb-3.5 text-base leading-[1.65] text-foreground last:mb-0">
            {absatz}
          </p>
        ))}
      </div>

      {funktionen && funktionen.length > 0 && (
        <div className="flex-[1_1_300px] self-start rounded-xl border border-border bg-white p-6 shadow-sm">
          <h3 className="mb-3.5 text-lg font-bold tracking-[-0.45px] text-foreground">Funktionen</h3>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {funktionen.map((funktion) => (
              <li key={funktion} className="flex gap-2.5 text-[14.5px] leading-[1.45] text-foreground">
                <svg
                  aria-hidden="true"
                  className="mt-0.5 size-4.5 shrink-0 text-primary-700"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {funktion}
              </li>
            ))}
          </ul>
        </div>
      )}

    </section>
  );
}
