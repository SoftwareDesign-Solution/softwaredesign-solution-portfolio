/**
 * @file haken-icon.tsx
 * @description Haken-Icon (24er viewBox) für Listen auf der Workshop-Detailseite.
 * @module app/workshops/[slug]/_components/haken-icon
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

/** Props für {@link HakenIcon}. */
interface HakenIconProps {
  /** Tailwind-Klassen für Farbe und Größe. Standard: `size-4.5 text-primary-700`. */
  className?: string;
}

/**
 * Dekorativer Haken in `currentColor`; ersetzt das Textzeichen „✓“, damit Größe
 * und Strichstärke zu den übrigen Icons passen.
 *
 * @param props - Siehe {@link HakenIconProps}
 * @returns Das SVG
 */
export default function HakenIcon({ className = "size-4.5 text-primary-700" }: HakenIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={`mt-0.5 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
