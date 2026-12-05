/**
 * @file leistungen-section.tsx
 * @description "Leistungen"-Sektion der Startseite: die vier Schwerpunkte als verlinkte Karten
 * mit Technologie-Zeile (per CSS-Subgrid kartenübergreifend ausgerichtet), darunter die projektübergreifenden Themen Beratung und Softwarequalität.
 * @module app/_components/sections/leistungen-section
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";

import SectionHeader from "../section-header";

/** Ein Schwerpunkt mit Verweis auf seine Leistungsseite. */
type Service = {
    title: string;
    description: string;
    /** Technologien, als Monospace-Zeile unter der Beschreibung. */
    tech: string[];
    /** Pfad der zugehörigen Leistungsseite. */
    href: string;
};

// Statische, redaktionelle Inhalte; die Texte der Leistungsseiten stehen in data/leistungen.ts
const SERVICES: Service[] = [
    {
        title: "Software- & App-Entwicklung",
        description: "Windows-Anwendungen, Web-APIs und mobile Apps mit dem .NET-Stack — maßgeschneidert und langfristig wartbar.",
        tech: [".NET", "ASP.NET Core", "Entity Framework", "DevExpress", ".NET MAUI"],
        href: "/leistungen/dotnet-app-entwicklung",
    },
    {
        title: "Web-Entwicklung",
        description: "Webanwendungen und Frontends von der Komponentenbibliothek bis zur End-to-End-Testabdeckung.",
        tech: ["React", "Next.js", "Vue.js", "Nuxt", "Angular", "Laravel", "Node.js"],
        href: "/leistungen/webentwicklung",
    },
    {
        title: "SAP Business One",
        description: "Customizing, Add-ons und Integrationen über den Service Layer — beratend und entwickelnd.",
        tech: ["Service Layer", "coresuite", "C#", "Web Client", "MCP"],
        href: "/leistungen/sap-business-one-entwicklung",
    },
    {
        title: "Workshops & Schulungen",
        description: "Praxisnahe Workshops für Softwareunternehmen und Schulungsanbieter, remote oder bei Ihnen vor Ort.",
        tech: ["Frontend", "Fullstack", "Tooling", "Testing"],
        href: "/leistungen/it-schulungen-inhouse",
    },
];

/**
 * "Leistungen"-Sektion der Startseite. Ersetzt die frühere Trennung in „Schwerpunkte“
 * und „Leistungen“, die inhaltlich fast dasselbe zeigten.
 *
 * @returns Die Leistungen-Sektion
 */
export default function LeistungenSection() {
    return (
        <section id="leistungen" className="mx-auto max-w-page scroll-mt-18 px-6 pt-24">

            <SectionHeader title="Leistungen">
                Vier Disziplinen, ein Ziel: Qualität.
            </SectionHeader>

            {/* Subgrid: Nummer, Titel, Beschreibung, Technologien und Link stehen in jeder Kartenzeile auf derselben Höhe.
                Vertikaler Abstand zwischen umbrechenden Karten über mb-6 statt gap-y, sonst landet die Lücke innerhalb der Karten. */}
            <div className="-mb-6 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICES.map((service, index) => (
                    <Link
                        key={service.title}
                        href={service.href}
                        className="group row-span-5 mb-6 grid grid-rows-subgrid rounded-xl border border-border bg-white p-6 text-foreground shadow-sm transition-colors hover:border-primary-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
                    >
                        <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
                        <span className="mt-5 text-[19px] font-bold tracking-[-0.45px]">{service.title}</span>
                        <span className="mt-2 text-[14.5px] leading-[1.55] text-muted">{service.description}</span>
                        <span className="mt-4 font-mono text-[11.5px] leading-[1.6] text-primary-700">{service.tech.join(" · ")}</span>
                        <span className="mt-4.5 border-t border-border pt-3.5 text-[13px] font-semibold text-primary-700 group-hover:text-primary-600">
                            Mehr erfahren <span aria-hidden="true">→</span>
                        </span>
                    </Link>
                ))}
            </div>

            {/* Projektübergreifend: gehört zu jeder Leistung, daher keine eigene Karte */}
            <div className="mt-6 grid grid-cols-1 gap-6 rounded-xl bg-surface px-7 py-6 md:grid-cols-2">
                <div>
                    <h3 className="text-[15px] font-bold text-foreground">Beratung &amp; Konzeption</h3>
                    <p className="mt-1.5 text-sm leading-[1.55] text-foreground">
                        In jedem Projekt: Anforderungen analysieren, Ziele festlegen und eine Lösung planen, die zu Ihrem Team passt.
                    </p>
                </div>
                <div>
                    <h3 className="text-[15px] font-bold text-foreground">Softwarequalität</h3>
                    <p className="mt-1.5 text-sm leading-[1.55] text-foreground">
                        Clean Code · Coding Guidelines · Unit-Testing · Codeanalyse · Code-Reviews
                    </p>
                </div>
            </div>

        </section>
    );
};
