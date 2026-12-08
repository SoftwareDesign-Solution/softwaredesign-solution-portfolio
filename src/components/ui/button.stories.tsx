/**
 * @file button.stories.tsx
 * @description Stories für den zentralen Button: alle Varianten, Größen sowie Lade-,
 * Deaktiviert- und Link-Zustand.
 * @module components/ui/button.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn } from "storybook/test";

import preview from "../../../.storybook/preview";
import Button from "./button";

const meta = preview.meta({
  component: Button,
  args: {
    children: "Workshop buchen",
    onClick: fn(),
  },
});

/**
 * @summary Hauptaktion einer Seite oder eines Formulars, z. B. „Workshop buchen“ oder „Anfrage senden“.
 *
 * Löst beim Klick `onClick` aus.
 */
export const Primary = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Workshop buchen" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

/** @summary Nebenaktion neben einem primären Button, z. B. „Abbrechen“ oder „Zurück“. */
export const Secondary = meta.story({
  args: { variant: "secondary", children: "Abbrechen" },
});

/** @summary Abschluss-Aktion in Modals, z. B. „Schließen“ im Status-Modal nach dem Absenden. */
export const Dark = meta.story({
  args: { variant: "dark", children: "Schließen" },
});

/** @summary Zurückhaltende Aktion auf hellen Flächen, z. B. in der Sidebar. */
export const Muted = meta.story({
  args: { variant: "muted", children: "Mehr erfahren" },
});

/** @summary Hervorgehobene Nebenaktion mit Rahmen in der Primärfarbe. */
export const Outline = meta.story({
  args: { variant: "outline", children: "Termine ansehen" },
});

/** @summary Aktion zum Hinzufügen von Einträgen, z. B. „+ Teilnehmer hinzufügen“. */
export const Dashed = meta.story({
  args: { variant: "dashed", size: "sm", children: "+ Teilnehmer hinzufügen" },
});

/** @summary Kleine Größe für dichte Bereiche wie Karten-Footer. */
export const Small = meta.story({
  args: { size: "sm" },
});

/** @summary Reiner Icon-Button, z. B. zum Erhöhen der Teilnehmerzahl; braucht ein `aria-label`. */
export const Icon = meta.story({
  args: { size: "icon", variant: "muted", children: "+", "aria-label": "Teilnehmer hinzufügen" },
});

/**
 * @summary Formular wird gerade gesendet: `isSubmitting` zeigt `loadingLabel` und deaktiviert den Button.
 */
export const Submitting = meta.story({
  args: { type: "submit", isSubmitting: true, children: "Anfrage senden" },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Wird gesendet …" });
    await expect(button).toBeDisabled();
  },
});

/** @summary Deaktiviert, z. B. solange die Einwilligung im Formular fehlt. */
export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Workshop buchen" })).toBeDisabled();
  },
});

/** @summary Mit `href` rendert der Button als `next/link`, z. B. für „Alle Workshops“. */
export const AsLink = meta.story({
  args: { href: "/workshops", children: "Alle Workshops" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Alle Workshops" })).toHaveAttribute("href", "/workshops");
  },
});

/** @summary Volle Breite, z. B. als Submit-Button in schmalen Formularen und auf Mobilgeräten. */
export const FullWidth = meta.story({
  args: { fullWidth: true, children: "Anfrage senden" },
});

/** Prüft, dass Tailwind und die Design-Tokens aus `globals.css` in Storybook geladen sind. */
export const CssCheck = meta.story({
  tags: ["!manifest"],
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Workshop buchen" });
    // Variante "primary" nutzt bg-primary-700 (#1565a5)
    await expect(getComputedStyle(button).backgroundColor).toBe("rgb(21, 101, 165)");
  },
});
