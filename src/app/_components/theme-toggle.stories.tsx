/**
 * @file theme-toggle.stories.tsx
 * @description Story für den Umschalter zwischen hellem und dunklem Design.
 * @module app/_components/theme-toggle.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import ThemeToggle from "./theme-toggle";

const meta = preview.meta({
  component: ThemeToggle,
});

/**
 * @summary Runder Button mit Mond (hell) bzw. Sonne (dunkel); schaltet die Klasse `dark` auf
 * `<html>` und merkt sich die Wahl in localStorage.
 */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Zu dunklem Design wechseln" }));
    await expect(canvas.getByRole("button", { name: "Zu hellem Design wechseln" })).toBeVisible();
    // Zurückschalten, damit nachfolgende Stories wieder hell starten
    await userEvent.click(canvas.getByRole("button", { name: "Zu hellem Design wechseln" }));
  },
});
