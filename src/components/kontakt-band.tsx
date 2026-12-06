/**
 * @file kontakt-band.tsx
 * @description Dunkles Kontakt-Band am Ende der Unterseiten mit Verweis auf /anfrage.
 * @module components/kontakt-band
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";

import Kicker from "./kicker";
import PfeilIcon from "./pfeil-icon";

/** Props für {@link KontaktBand}. */
interface KontaktBandProps {
  /** Beschriftung der Schaltfläche, z. B. "Projekt anfragen". */
  ctaText: string;
  /** Ziel der Schaltfläche. Standard: `/anfrage`. */
  href?: string;
  /** Kicker über der Überschrift. Standard: "Kontakt". */
  kicker?: string;
  /** Überschrift. Standard: "Lassen Sie uns sprechen." */
  titel?: string;
  /** Einleitungssatz unter der Überschrift. */
  text?: string;
  /** Optionale id, z. B. `kontakt` als Sprungziel der Navigation auf der Startseite. */
  id?: string;
}

/**
 * Kontakt-Band auf `primary-950`. Ohne weitere Props die Variante der Leistungsseiten,
 * die Workshop-Seite nutzt es mit eigenem Text als Inhouse-Band.
 *
 * @param props - Siehe {@link KontaktBandProps}
 * @returns Das Kontakt-Band
 */
export default function KontaktBand({
  ctaText,
  href = "/anfrage",
  kicker = "Kontakt",
  titel = "Lassen Sie uns sprechen.",
  text = "Schildern Sie kurz Ihr Anliegen — ich melde mich für ein unverbindliches Vorgespräch.",
  id,
}: KontaktBandProps) {
  return (
    <section id={id} aria-labelledby="kontakt-band-titel" className="scroll-mt-18 bg-primary-950 py-16 text-white dark:mx-4 dark:rounded-2xl dark:border dark:mb-16 dark:border-primary-100 md:dark:mx-8">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-6 px-6 md:px-12">
        <div className="max-w-150">
          <Kicker hell>{kicker}</Kicker>
          <h2 id="kontakt-band-titel" className="mb-2.5 text-[30px] font-bold tracking-[-0.8px]">
            {titel}
          </h2>
          <p className="text-base leading-[1.55] text-on-primary-muted">{text}</p>
        </div>

        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-primary-950 transition-colors hover:bg-on-primary-muted"
        >
          {ctaText}
          <PfeilIcon />
        </Link>
      </div>
    </section>
  );
}
