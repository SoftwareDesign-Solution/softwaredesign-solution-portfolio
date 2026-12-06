/**
 * @file header.tsx
 * @description Sticky Seitenkopf mit Logo, Desktop-Navigation und mobilem Hamburger-Menü.
 * @module app/_components/header
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from 'react';

import DesktopNavbar from "./desktop-navbar";
import HamburgerButton from './hamburger-button';
import MobileMenu from './mobile-menu';

/**
 * Sticky Seitenkopf mit Logo, Desktop-Navigation und mobilem Hamburger-Menü.
 *
 * @returns Den Seitenkopf
 */
export default function Header() {

    const [menuOpen, setMenuOpen] = useState(false);

    // Scroll sperren, solange das Overlay offen ist
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);
    
    // header: z-20
    return (
        <header className="sticky top-0 z-100 grid grid-cols-[auto_1fr_auto] md:grid-cols-[1fr_1fr] items-center overflow-visible bg-background px-12 py-4.5 text-[13px] tracking-[0.2px]">
            
            <Link href="/" className="text-foreground no-underline">
                {/* Zwei Logo-Varianten: das Original hat einen weißen Hintergrund, im Dark Mode
                    erscheint stattdessen eine helle, freigestellte Fassung */}
                <Image 
                    src="/assets/SoftwareDesign-Solution.png" 
                    alt="SoftwareDesign-Solution Logo" 
                    width={666} 
                    height={210}
                    className="pointer-events-none h-auto w-50 object-contain dark:hidden"
                />
                <Image 
                    src="/assets/SoftwareDesign-Solution-dark.png" 
                    alt="SoftwareDesign-Solution Logo" 
                    width={666} 
                    height={210}
                    className="pointer-events-none hidden h-auto w-50 object-contain dark:block"
                />
            </Link>

            <DesktopNavbar />

            {/* Platzhalter */}
            <div />

            <HamburgerButton isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />

            <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

        </header>
    )
};