/**
 * @file stat-item.tsx
 * @description Label/Wert-Paar in der Eckdaten-Leiste des Workshop-Headers (z.B. Dauer, Format, Sprache).
 * @module app/workshops/[slug]/_components/stat-item
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

/** Props für {@link StatItem}. */
interface StatItemProps {
  label?: string;
  value?: string;
}

/**
 * Label/Wert-Paar (z.B. "Dauer: 3 Tage") als Zelle der Eckdaten-Leiste.
 * Muss innerhalb eines `<dl>` stehen.
 *
 * @param props - Siehe {@link StatItemProps}
 * @returns Die Kennzahl
 */
export default function StatItem({ label, value }: StatItemProps) {
  return (
    <div className="bg-white px-5 py-4">
      <dt className="text-[11px] font-semibold uppercase tracking-[1.5px] text-muted">{label}</dt>
      <dd className="mt-1 text-[15px] font-semibold text-foreground">{value ?? "–"}</dd>
    </div>
  );
}
