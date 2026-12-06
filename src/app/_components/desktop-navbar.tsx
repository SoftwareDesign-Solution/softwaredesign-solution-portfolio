/**
 * @file desktop-navbar.tsx
 * @description Horizontale Desktop-Navigationsleiste mit Anker-Links zu den Sektionen der Startseite
 * und dem Button „Anfragen“.
 * @module app/_components/desktop-navbar
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import ThemeToggle from "./theme-toggle";

/**
 * Horizontale Navigationsleiste für Desktop-Ansichten (ab `md`), verlinkt zu den Anker-Sektionen der Startseite.
 * Der Button „Anfragen“ entfällt auf /anfrage selbst, dort wäre er ein Link auf die aktuelle Seite.
 *
 * @returns Die Desktop-Navigationsleiste
 */
export default function DesktopNavbar() {

    const pathname = usePathname();

    return (
        <nav className="hidden items-center justify-center gap-8 text-[11px] font-medium uppercase tracking-[1.5px] whitespace-nowrap md:flex">

            {/* Über mich */}
            <Link href="/#ueber-mich" className="dt-nav-link inline-block cursor-pointer text-foreground no-underline transition-colors duration-150 hover:text-muted hover:text-bold">
                Über mich
            </Link>

            {/* Leistungen */}
            <Link href="/#leistungen" className="dt-nav-link inline-block cursor-pointer text-foreground no-underline transition-colors duration-150 hover:text-muted hover:text-bold">
                Leistungen
            </Link>

            {/* Workshops */}
            <Link href="/#workshops" className="dt-nav-link inline-block cursor-pointer text-foreground no-underline transition-colors duration-150 hover:text-muted hover:text-bold">
                Workshops
            </Link>

            {/* Referenzen */}
            <Link href="/referenzen" className="dt-nav-link inline-block cursor-pointer text-foreground no-underline transition-colors duration-150 hover:text-muted hover:text-bold">
                Referenzen
            </Link>

            {/* Kontakt */}
            <Link href="/#kontakt" className="dt-nav-link inline-block cursor-pointer text-foreground no-underline transition-colors duration-150 hover:text-muted hover:text-bold">
                Kontakt
            </Link>

            {/* Hell/Dunkel */}
            <ThemeToggle />

            {/* Anfragen */}
            {pathname !== "/anfrage" && (
                <Link href="/anfrage" className="inline-flex items-center rounded-md bg-primary-700 px-4 py-2.5 text-[13px] font-semibold normal-case tracking-normal text-white transition-colors hover:bg-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700">
                    Anfragen
                </Link>
            )}

        </nav>
    )
}