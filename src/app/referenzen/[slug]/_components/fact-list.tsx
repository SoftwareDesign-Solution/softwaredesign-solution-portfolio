/**
 * @file fact-list.tsx
 * @description Faktenzeile der Detailseite (Kunde, Branche, Zeitraum, Rolle) als
 * weiße Leiste im Kopfbereich.
 * @module app/referenzen/[id]/_components/fact-list
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

/** Ein einzelner Fakt: Label und Wert. */
export interface Fakt {
  label: string;
  value: string;
}

/** Props für {@link FactList}. */
interface FactListProps {
  fakten: Fakt[];
}

/**
 * Faktenzeile als Definitionsliste (`<dl>`): auf dem Handy zweispaltig, ab `sm`
 * in einer Reihe. `gap-px` auf `bg-border` ergibt die Trennlinien zwischen den Zellen.
 *
 * @param props - Siehe {@link FactListProps}
 * @returns Die Faktenzeile
 */
export default function FactList({ fakten }: FactListProps) {
  return (
    <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:auto-cols-fr sm:grid-flow-col">
      {fakten.map(({ label, value }) => (
        <div key={label} className="bg-white px-5 py-4">
          <dt className="text-[11px] font-semibold uppercase tracking-[1.5px] text-muted">{label}</dt>
          <dd className="mt-1 text-[15px] font-semibold leading-normal text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
