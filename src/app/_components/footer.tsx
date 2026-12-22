/**
 * @file footer.tsx
 * @description Globale Fußzeile mit Copyright-Hinweis und Links zu den rechtlichen Seiten.
 * @module app/_components/footer
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";

/**
 * Globale Fußzeile mit Copyright-Hinweis und Links zu den rechtlichen Seiten.
 *
 * @returns Die Fußzeile
 */
export default function Footer() {
    return (
        <footer className="pt-10 px-12 pb-12 flex justify-between items-center border-t border-border text-sm text-muted flex-wrap gap-6">
            <div>© {new Date().getFullYear()} Manuel Kübler - SoftwareDesign-Solution</div>
            <div className="flex gap-8 flex-wrap">
                <Link href="/impressum">Impressum</Link>
                <Link href="/datenschutz">Datenschutz</Link>
                <Link href="/agb">AGB</Link>
            </div>
        </footer>
    );
};