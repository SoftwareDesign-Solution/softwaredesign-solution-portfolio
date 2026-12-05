/**
 * @file abschnitt.tsx
 * @description Rahmen eines Abschnitts der Unterseiten (Leistungs- und Workshop-Seiten): Kicker, H2 und Inhalt.
 * @module components/abschnitt
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { ReactNode } from "react";

import Kicker from "./kicker";

/** Props für {@link Abschnitt}. */
interface AbschnittProps {
  /** Eindeutige id, auch Sprungziel für Anker-Links und `aria-labelledby`. */
  id: string;
  kicker: string;
  titel: string;
  /** Optionaler Einleitungssatz unter der Überschrift. */
  beschreibung?: ReactNode;
  children: ReactNode;
}

/**
 * Abschnitt mit Kicker und Überschrift (H2) im Stil der Unterseiten.
 * `scroll-mt-28` hält Anker-Sprünge frei vom Sticky-Header.
 *
 * @param props - Siehe {@link AbschnittProps}
 * @returns Der Abschnitt
 */
export default function Abschnitt({ id, kicker, titel, beschreibung, children }: AbschnittProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titel`} className="scroll-mt-28 pt-18">
      <div className="mb-7">
        <Kicker>{kicker}</Kicker>
        <h2 id={`${id}-titel`} className="text-[30px] font-bold leading-[1.15] tracking-[-0.8px] text-foreground">
          {titel}
        </h2>
        {beschreibung && <p className="mt-3 text-[15px] leading-[1.6] text-muted">{beschreibung}</p>}
      </div>
      {children}
    </section>
  );
}
