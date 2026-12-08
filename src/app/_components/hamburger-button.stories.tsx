/**
 * @file hamburger-button.stories.tsx
 * @description Stories für den Hamburger-Button des mobilen Menüs (geschlossen/geöffnet).
 * @module app/_components/hamburger-button.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn } from "storybook/test";

import preview from "../../../.storybook/preview";
import HamburgerButton from "./hamburger-button";

const meta = preview.meta({
  component: HamburgerButton,
  args: { isOpen: false, onClick: fn() },
  // Der Button ist nur unterhalb von md sichtbar und absolut positioniert – daher Mobil-Viewport mit Rahmen
  globals: { viewport: { value: "mobile1", isRotated: false } },
  decorators: [
    (Story) => (
      <div className="relative h-16 bg-background">
        <Story />
      </div>
    ),
  ],
});

/** @summary Geschlossenes Menü: drei Striche, Label „Menü öffnen“; Klick ruft `onClick` auf. */
export const Closed = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Menü öffnen" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

/** @summary Geöffnetes Menü: Striche werden zum X, Label „Menü schließen“. */
export const Open = meta.story({
  args: { isOpen: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Menü schließen" })).toBeVisible();
  },
});
