/**
 * @file project-hero.tsx
 * @description Kopfbereich der Detailseite: Kunden-Kicker, Titel, Beschreibung
 * und Call-to-Action zur Anfrage-Seite, optional mit Link zum GitHub-Repository.
 * @module app/referenzen/[id]/_components/project-hero
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";

/** Props für {@link ProjectHero}. */
interface ProjectHeroProps {
  kunde: string;
  titel: string;
  beschreibung: string;
  /** Beschriftung des Buttons. Standard: "Ähnliches Projekt anfragen". */
  ctaText?: string;
  /** Optionaler Link zum öffentlichen GitHub-Repository des Projekts. */
  github?: string;
}

/**
 * Kopfbereich der Referenz-Detailseite.
 *
 * @param props - Siehe {@link ProjectHeroProps}
 * @returns Der Hero-Bereich
 */
export default function ProjectHero({ kunde, titel, beschreibung, ctaText = "Ähnliches Projekt anfragen", github }: ProjectHeroProps) {
  return (
    <header className="mb-8">
      <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[1.5px] text-accent">
        <span className="h-2 w-2 rounded-full bg-primary-700" />
        {kunde}
      </div>

      <h1 className="mb-3 text-[40px] font-bold leading-[1.1] tracking-[-1px] text-foreground">{titel}</h1>

      <p className="mb-7 max-w-160 text-lg leading-[1.55] text-foreground">{beschreibung}</p>

      {/*
      <Link
        href="/anfrage"
        className="inline-flex items-center gap-2 rounded-md bg-primary-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
      >
        {ctaText}
        <span aria-hidden="true">→</span>
      </Link>
      */}

      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/anfrage"
          className="inline-flex items-center gap-2 rounded-md bg-primary-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
        >
          {ctaText}
          <span aria-hidden="true">→</span>
        </Link>

        {/* Wie in der Referenz-Übersicht: externer Link zum Repository, nur wenn vorhanden */}
        {github && (
          <Link
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-surface px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-border"
          >
            Quellcode auf GitHub
            <span aria-hidden="true">↗</span>
            <span className="sr-only">(öffnet in neuem Tab)</span>
          </Link>
        )}
      </div>
    </header>
  );
}
