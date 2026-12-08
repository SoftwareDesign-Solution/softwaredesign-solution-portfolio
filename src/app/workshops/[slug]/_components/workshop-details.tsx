/**
 * @file workshop-details.tsx
 * @description Hauptinhalt der Workshop-Detailseite: setzt Abschnitts-Navigation, Überblick,
 * Agenda, Zielgruppe, Trainer und FAQ zusammen. Die Abschnitte liegen in eigenen Dateien.
 * @module app/workshops/[slug]/_components/workshop-details
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { WORKSHOP_FAQ } from "@/data/workshop-faq";
import { Workshop } from "@/types/workshop";

import AbschnittsNavigation from "./abschnitts-navigation";
import TrainerProfil from "./trainer-profil";
import WorkshopAgenda from "./workshop-agenda";
import WorkshopFaqAbschnitt from "./workshop-faq-abschnitt";
import WorkshopUeberblick from "./workshop-ueberblick";
import WorkshopZielgruppe from "./workshop-zielgruppe";

/**
 * Hauptinhalt der Workshop-Detailseite. Abschnitte ohne Daten (z.B. leere Agenda)
 * entfallen samt Eintrag in der Abschnitts-Navigation.
 *
 * @param workshop - Der anzuzeigende Workshop
 * @returns Den Hauptinhalt der Detailseite
 */
export default function WorkshopDetails(workshop: Workshop) {

    const agenda = workshop.agenda ?? [];
    const lernziele = workshop.lernziele ?? [];
    const zielgruppe = workshop.zielgruppe ?? [];
    const voraussetzungen = workshop.voraussetzungen ?? [];

    const zeigeAgenda = agenda.length > 0;
    const zeigeZielgruppe = zielgruppe.length > 0 || voraussetzungen.length > 0;
    const zeigeFaq = WORKSHOP_FAQ.length > 0;

    // Navigation nur zu Abschnitten, die auch gerendert werden
    const navigation = [
        { href: "#ueberblick", label: "Überblick", sichtbar: true },
        { href: "#agenda", label: "Agenda", sichtbar: zeigeAgenda },
        { href: "#zielgruppe", label: "Zielgruppe", sichtbar: zeigeZielgruppe },
        { href: "#trainer", label: "Trainer", sichtbar: Boolean(workshop.trainer) },
        { href: "#faq", label: "FAQ", sichtbar: zeigeFaq },
    ].filter((eintrag) => eintrag.sichtbar);

    return (
        <div>
            <AbschnittsNavigation eintraege={navigation} />
            <WorkshopUeberblick beschreibung={workshop.beschreibung} lernziele={lernziele} />
            {zeigeAgenda && <WorkshopAgenda agenda={agenda} />}
            {zeigeZielgruppe && <WorkshopZielgruppe zielgruppe={zielgruppe} voraussetzungen={voraussetzungen} />}
            {workshop.trainer && <TrainerProfil trainer={workshop.trainer} />}
            {zeigeFaq && <WorkshopFaqAbschnitt />}
        </div>
    );
}
