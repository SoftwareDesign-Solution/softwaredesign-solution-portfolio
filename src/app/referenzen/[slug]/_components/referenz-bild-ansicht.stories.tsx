/**
 * @file referenz-bild-ansicht.stories.tsx
 * @description Stories für die Einzelansicht eines Projektbilds mit Blätter-Navigation.
 * @module app/referenzen/[slug]/_components/referenz-bild-ansicht.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../../.storybook/preview";
import ReferenzBildAnsicht from "./referenz-bild-ansicht";

const meta = preview.meta({
  component: ReferenzBildAnsicht,
  // Platzhalterbilder aus public/, damit Stories ohne Blob-Storage laufen
  args: {
    projektId: "travel-planner",
    index: 1,
    bilder: [
  { src: "/assets/SoftwareDesign-Solution.png", alt: "Startseite (Platzhalterbild)", bildunterschrift: "Startseite" },
  { src: "/assets/SoftwareDesign-Solution-dark.png", alt: "Startseite im Dark Mode (Platzhalterbild)", bildunterschrift: "Dark Mode" },
  { src: "/assets/SoftwareDesign-Solution.png", alt: "Workshop-Seite (Platzhalterbild)", bildunterschrift: "Workshop-Seite" },
],
  },
});

/** @summary Bild in voller Größe mit Bildunterschrift und Links zum vorherigen/nächsten Bild. */
export const Default = meta.story({});

/** @summary Erstes Bild. */
export const First = meta.story({ args: { index: 0 } });

/** @summary Ohne Bildunterschrift (`zeigeCaption={false}`), wie im Modal. */
export const WithoutCaption = meta.story({ args: { zeigeCaption: false } });
