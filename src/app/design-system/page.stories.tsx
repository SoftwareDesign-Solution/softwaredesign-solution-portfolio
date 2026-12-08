/**
 * @file page.stories.tsx
 * @description Zeigt die interne Design-System-Seite (/design-system) als Seite in Storybook,
 * damit Farbpalette, Typografie und Komponenten neben den Komponenten-Stories nachschlagbar sind.
 * @module app/design-system/page.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../.storybook/preview";
import DesignSystemPage from "./page";

const meta = preview.meta({
  // Eigener Titel statt des Dateipfads ("App/Design System/Page"), damit die Seite oben in der Sidebar steht
  title: "Design-System",
  component: DesignSystemPage,
  parameters: {
    layout: "fullscreen",
  },
});

/**
 * @summary Styleguide mit allen Theme-Farben (Primary, Neutral, Error, Success, Warning), Typografie,
 * Buttons, Badges, Formularelementen und Cards. Im Dark Mode über den Theme-Umschalter prüfbar.
 */
export const Overview = meta.story({
  name: "Übersicht",
  play: async ({ canvas }) => {
    await canvas.findByRole("heading", { level: 1, name: "Farbpalette & Verwendung" });
  },
});
