/**
 * @file ueber-mich-section.tsx
 * @description "Über mich"-Sektion der Startseite: Kurzprofil in Ich-Form, Eckdaten und
 * Verweise auf Referenzen und GitHub. Sprungziel des Navigationspunkts „Über mich“.
 * @module app/_components/sections/ueber-mich-section
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";

import SectionHeader from "../section-header";

// Redaktionelle Eckdaten zum Profil
const ECKDATEN = [
    { label: "Erfahrung", value: "Über 12 Jahre in Projekten" },
    { label: "Arbeitsweise", value: "Freiberuflich · remote und vor Ort" },
    { label: "Schulungen", value: "Softwareunternehmen und Schulungsanbieter" },
    { label: "Standort", value: "Iserlohn" },
];

/**
 * "Über mich"-Sektion der Startseite.
 *
 * @returns Die Über-mich-Sektion
 */
export default function UeberMichSection() {
    return (
        <section id="ueber-mich" className="mx-auto grid max-w-page scroll-mt-18 grid-cols-1 items-center gap-14 px-6 py-28 lg:grid-cols-[minmax(0,1fr)_360px]">

            <div>
                <SectionHeader title="Über mich">
                    Entwickler und Trainer in einer Person.
                </SectionHeader>

                <div className="-mt-6 max-w-170 text-base leading-[1.65] text-foreground">
                    <p>
                        Ich bin freiberuflicher Full-Stack-Entwickler und IT-Trainer mit über 12 Jahren Projekterfahrung.
                        Ich begleite Unternehmen von der Konzeption moderner Webanwendungen bis zur Anbindung und
                        Erweiterung von SAP Business One.
                    </p>
                    <p className="mt-3.5">
                        Was ich in Projekten lerne, fließt direkt in meine Workshops — und umgekehrt. Beispielprojekte
                        und Lehrmaterialien sind auf GitHub öffentlich.
                    </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-6">
                    <Link href="/referenzen" className="text-sm font-semibold text-primary-700 hover:text-primary-600">
                        Referenzen ansehen <span aria-hidden="true">→</span>
                    </Link>
                    <a
                        href="https://github.com/SoftwareDesign-Solution"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[12.5px] text-primary-700 hover:text-primary-600"
                    >
                        github.com/SoftwareDesign-Solution ↗
                    </a>
                </div>
            </div>

            <dl className="m-0 overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                {ECKDATEN.map(({ label, value }) => (
                    <div key={label} className="border-b border-border px-6 py-4.5 last:border-b-0">
                        <dt className="text-[11px] font-semibold uppercase tracking-[1.5px] text-muted">{label}</dt>
                        <dd className="mt-1 text-[15px] font-semibold text-foreground">{value}</dd>
                    </div>
                ))}
            </dl>

        </section>
    );
};
