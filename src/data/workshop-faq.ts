/**
 * @file workshop-faq.ts
 * @description Allgemeine, workshopübergreifende Fragen für die Workshop-Detailseiten.
 * Workshopspezifische Fragen kommen später als JSONB-Spalte aus der Tabelle `workshop`.
 * @module data/workshop-faq
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { FaqFrage } from "@/components/faq-liste";

/**
 * Fragen zu Buchung und Ablauf, die für alle Workshops gelten.
 * Die Antworten spiegeln die Hinweise der Buchungskarte und die Regeln der AGB –
 * bei Änderungen der AGB hier mitziehen.
 */
export const WORKSHOP_FAQ: FaqFrage[] = [
  {
    frage: "Bis wann kann ich kostenlos stornieren?",
    antwort: "Bis 14 Tage vor Beginn ist die Stornierung kostenlos. Die Einzelheiten regeln die AGB.",
  },
  {
    frage: "Wann erhalte ich die Rechnung?",
    antwort: "Die Rechnung kommt nach dem Workshop per E-Mail, mit einem Zahlungsziel von 14 Tagen.",
  },
  {
    frage: "Was passiert, wenn ein Termin abgesagt wird?",
    antwort: "Sage ich einen Termin ab, entstehen Ihnen keine Kosten.",
  },
  {
    frage: "Wie viele Personen können teilnehmen?",
    antwort: "Bis zu 20 Personen pro Termin. Für größere Gruppen bietet sich ein Inhouse-Workshop an.",
  },
  {
    frage: "Gibt es den Workshop auch nur für unser Team?",
    antwort:
      "Ja, als Inhouse-Workshop remote oder bei Ihnen vor Ort. In der Angebotsanfrage wählen Sie dafür „Termin nach Absprache“ und stellen die Themen selbst zusammen.",
  },
];
