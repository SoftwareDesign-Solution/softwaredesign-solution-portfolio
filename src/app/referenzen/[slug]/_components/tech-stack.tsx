/**
 * @file tech-stack.tsx
 * @description Technologien der Detailseite: als Chip-Reihe oder, wenn vorhanden,
 * gruppiert in Karten (z. B. je Framework-Variante).
 * @module app/referenzen/[slug]/_components/tech-stack
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { ReferenzStackGruppe } from "@/types/referenz";

import Kicker from "@/components/kicker";

/** Props für {@link TechStack}. */
interface TechStackProps {
  stack: string[];
  /** Optional, gruppierte Darstellung; hat Vorrang vor `stack`. */
  gruppen?: ReferenzStackGruppe[];
  /** Überschrift über den Gruppen. Standard: "Womit es gebaut ist." */
  titel?: string;
}

// Chip-Stil im Stil der Leistungsseiten
const CHIP = "rounded-sm border border-primary-200 bg-primary-50 px-2 py-1 font-mono text-[11.5px] text-primary-700";

/**
 * Zeigt den Tech-Stack. Mit `gruppen` als Abschnitt mit Kicker, Überschrift und je einer
 * Karte pro Gruppe; sonst wie bisher als kompakte Chip-Reihe unter "Technologien".
 *
 * @param props - Siehe {@link TechStackProps}
 * @returns Der Technologie-Bereich
 */
export default function TechStack({ stack, gruppen, titel = "Womit es gebaut ist." }: TechStackProps) {

  if (gruppen && gruppen.length > 0) {
    return (
      <section aria-labelledby="technologien-titel">
        <Kicker>Technologien</Kicker>
        <h2 id="technologien-titel" className="mb-6 text-[30px] font-bold leading-[1.15] tracking-[-0.8px] text-foreground">
          {titel}
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gruppen.map((gruppe) => (
            <div key={gruppe.name} className="rounded-xl border border-border bg-white px-6 py-5">
              <h3 className="mb-3 text-[15px] font-bold text-foreground">{gruppe.name}</h3>
              <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                {gruppe.technologien.map((technologie) => (
                  <li key={technologie} className={CHIP}>{technologie}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="technologien-titel" className="mb-10">
      <h2
        id="technologien-titel"
        className="mb-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-muted"
      >
        Technologien
      </h2>

      <ul className="flex flex-wrap gap-2">
        {stack.map((technologie) => (
          <li key={technologie} className={CHIP}>
            {technologie}
          </li>
        ))}
      </ul>
    </section>
  );
}
