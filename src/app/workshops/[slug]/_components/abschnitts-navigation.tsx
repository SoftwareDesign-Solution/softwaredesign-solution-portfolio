/**
 * @file abschnitts-navigation.tsx
 * @description Sprungnavigation zu den Abschnitten der Workshop-Detailseite.
 * @module app/workshops/[slug]/_components/abschnitts-navigation
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

/** Ein Eintrag der Abschnitts-Navigation. */
export type NavigationsEintrag = {
    href: string;
    label: string;
};

/**
 * Sprungnavigation zu den Abschnitten der Workshop-Detailseite.
 *
 * @param props.eintraege - Die anzuzeigenden Sprungziele
 * @returns Die Abschnitts-Navigation
 */
export default function AbschnittsNavigation({ eintraege }: { eintraege: NavigationsEintrag[] }) {
    return (
        <nav aria-label="Abschnitte" className="border-b border-border">
            <ul className="m-0 flex list-none flex-wrap gap-x-8 p-0 text-sm font-medium">
                {eintraege.map((eintrag) => (
                    <li key={eintrag.href}>
                        <a
                            href={eintrag.href}
                            className="-mb-px block border-b-2 border-transparent py-4 text-foreground transition-colors hover:border-primary-700 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
                        >
                            {eintrag.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
