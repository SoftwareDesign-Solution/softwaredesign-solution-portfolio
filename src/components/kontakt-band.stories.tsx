/**
 * @file kontakt-band.stories.tsx
 * @description Stories für das dunkle Kontakt-Band mit Call-to-Action am Seitenende.
 * @module components/kontakt-band.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../.storybook/preview";
import KontaktBand from "./kontakt-band";

const meta = preview.meta({
  component: KontaktBand,
  args: { ctaText: "Projekt anfragen" },
  parameters: { layout: "fullscreen" },
});

/** @summary Standardtexte („Lassen Sie uns sprechen.“) und Link zur Anfrage-Seite. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Projekt anfragen" })).toHaveAttribute("href", "/anfrage");
  },
});

/** @summary Mit eigenen Texten und Ziel, z. B. auf der Startseite. */
export const CustomTexts = meta.story({
  args: {
    kicker: "Workshop",
    titel: "Inhouse-Workshop für Ihr Team?",
    text: "Alle Workshops gibt es auch bei Ihnen vor Ort, mit Themen passend zu Ihrem Projekt.",
    ctaText: "Angebot anfragen",
    href: "/anfrage?art=workshop",
  },
});
