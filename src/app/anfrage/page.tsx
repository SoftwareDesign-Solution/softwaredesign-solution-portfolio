/**
 * @file page.tsx
 * @description Seite /anfrage: Hero, das allgemeine Kontaktformular und eine Seitenleiste
 * mit dem weiteren Ablauf und dem direkten Kontakt per E-Mail.
 * @module app/anfrage/page
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { Metadata } from "next";

import ContactRequestForm from "@/components/forms/contact-request/contact-request-form";
import Kicker from "@/components/kicker";
import { STANDARD_VORGEHEN } from "@/data/leistungen";

export const metadata: Metadata = {
  title: `Anfrage - ${process.env.APP_TITLE}`,
  description: "Beratung, Entwicklung oder Workshop anfragen: Schildern Sie kurz Ihr Anliegen – Manuel Kübler meldet sich umgehend für ein unverbindliches Vorgespräch.",
  alternates: { canonical: "/anfrage" },
};

// Die ersten drei Schritte des Standard-Vorgehens; die Übergabe ist für die Anfrage noch zu weit weg
const NAECHSTE_SCHRITTE = STANDARD_VORGEHEN.slice(0, 3);

/**
 * Seite /anfrage: Hero, das allgemeine {@link ContactRequestForm} und eine mitlaufende
 * Seitenleiste („So geht es weiter“, direkter Kontakt).
 *
 * @returns Die Anfrage-Seite
 */
export default function AnfragePage() {
    return (
        <article>

            {/* Hero */}
            <div className="border-b border-border">
                <div className="mx-auto max-w-page px-6 pb-13 pt-12">
                    <Kicker>Anfrage</Kicker>
                    <h1 className="mb-3.5 text-[40px] font-bold leading-11 tracking-[-1px] text-foreground">
                        Lassen Sie uns sprechen.
                    </h1>
                    <p className="max-w-160 text-[17px] leading-[1.6] text-foreground">
                        Beratung, Coaching oder Workshop — schreiben Sie mir, worum es geht. Ich melde mich umgehend
                        bei Ihnen, und wir vereinbaren ein unverbindliches Vorgespräch.
                    </p>
                </div>
            </div>

            <div className="mx-auto grid max-w-page grid-cols-1 gap-12 px-6 pb-22 pt-12 lg:grid-cols-[minmax(0,1fr)_320px]">

                <ContactRequestForm />

                {/* Seitenleiste: Grid-Zelle über die volle Höhe, Inhalt sticky */}
                <aside aria-label="Ablauf und Kontakt">
                    <div className="sticky top-24 flex flex-col gap-5">

                        <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
                            <div className="text-[11px] font-semibold uppercase tracking-[1.5px] text-primary-700">
                                So geht es weiter
                            </div>
                            <ol className="m-0 mt-4 flex list-none flex-col gap-4 p-0">
                                {NAECHSTE_SCHRITTE.map((schritt, index) => (
                                    <li key={schritt.titel} className="flex gap-3.5">
                                        <span className="pt-0.5 font-mono text-xs text-primary-700">{String(index + 1).padStart(2, "0")}</span>
                                        <span>
                                            <span className="block text-[14.5px] font-bold text-foreground">{schritt.titel}</span>
                                            <span className="block text-[13.5px] leading-normal text-foreground">{schritt.beschreibung}</span>
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="flex items-center gap-4 rounded-xl border border-border bg-white p-5">
                            {/* Initialen, bis ein Porträtfoto eingebunden ist */}
                            <div aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary-100 text-lg font-bold text-primary-900">
                                MK
                            </div>
                            <div className="min-w-0">
                                <div className="text-[15px] font-bold text-foreground">Manuel Kübler</div>
                                <div className="text-[13px] text-muted">Lieber direkt per E-Mail?</div>
                                <a
                                    href="mailto:mail@softwaredesign-solution.de"
                                    className="mt-0.5 inline-block text-[13px] font-semibold text-primary-700 wrap-anywhere hover:text-primary-600"
                                >
                                    mail@softwaredesign-solution.de
                                </a>
                            </div>
                        </div>

                    </div>
                </aside>

            </div>

        </article>
    );
}
