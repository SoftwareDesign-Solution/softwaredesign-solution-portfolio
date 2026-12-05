/**
 * @file faq-liste.tsx
 * @description Häufige Fragen als aufklappbare Liste (native `<details>`), genutzt auf
 * Leistungs- und Workshop-Seiten.
 * @module components/faq-liste
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

/** Eine Frage mit Antwort. `LeistungFrage` ist strukturgleich und kann direkt übergeben werden. */
export interface FaqFrage {
  frage: string;
  antwort: string;
}

/** Props für {@link FaqListe}. */
interface FaqListeProps {
  fragen: FaqFrage[];
}

/**
 * FAQ ohne JavaScript: `<details>` ist per Tastatur bedienbar und für Crawler vollständig im HTML.
 * Die erste Frage ist geöffnet.
 *
 * @param props - Siehe {@link FaqListeProps}
 * @returns Die FAQ-Liste
 */
export default function FaqListe({ fragen }: FaqListeProps) {
  return (
    <div className="border-b border-border">
      {fragen.map(({ frage, antwort }, index) => (
        <details key={frage} open={index === 0} className="group border-t border-border py-4.5">
          <summary className="cursor-pointer text-base font-semibold text-foreground marker:text-primary-700">
            {frage}
          </summary>
          <p className="mt-2.5 max-w-180 text-[15px] leading-[1.6] text-foreground">{antwort}</p>
        </details>
      ))}
    </div>
  );
}
