/**
 * @file preview.tsx
 * @description Gemeinsame Storybook-Vorschau: lädt die globalen Styles der App und
 * stellt Hell-/Dunkel-Modus sowie die Hintergrund-Tokens als Umschalter bereit.
 * @module .storybook/preview
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import addonThemes, { withThemeByClassName } from "@storybook/addon-themes";
import { definePreview } from "@storybook/nextjs-vite";
import { sb } from "storybook/test";

// useModal wird gemockt: Der echte ModalProvider lädt die Formular-Modals samt Server Actions und Turnstile
// sb.mock braucht den Pfad mit Dateiendung; TypeScript erlaubt ".tsx" in Imports nur mit allowImportingTsExtensions
// @ts-expect-error TS5097
sb.mock(import("../src/providers/modal-provider.tsx"));

// Server Actions und Turnstile werden durch Mocks in den __mocks__-Ordnern ersetzt:
// Formular-Stories laufen so ohne Datenbank, E-Mail-Versand und externes Cloudflare-Skript
// @ts-expect-error TS5097
sb.mock(import("../src/app/actions/create-booking.ts"));
// @ts-expect-error TS5097
sb.mock(import("../src/app/actions/create-quote-request.ts"));
// @ts-expect-error TS5097
sb.mock(import("../src/app/actions/create-notification-signup.ts"));
// @ts-expect-error TS5097
sb.mock(import("../src/app/actions/send-contact-request.ts"));
// @ts-expect-error TS5097
sb.mock(import("../src/app/actions/check-gutschein.ts"));
// @ts-expect-error TS5097
sb.mock(import("../src/components/forms/shared/turnstile-widget.tsx"));

// Hinweisleiste: liest sonst die HINWEIS_*-Umgebungsvariablen, die es in Storybook nicht gibt
// @ts-expect-error TS5097
sb.mock(import("../src/lib/hinweis.ts"));

// Dieselbe CSS-Datei wie im Root-Layout, damit Tailwind-Klassen und Design-Tokens greifen
import "../src/app/globals.css";

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  // Für jede Komponente automatisch eine Doku-Seite aus Props, JSDoc und Stories erzeugen
  tags: ["autodocs"],
  decorators: [
    // Die App schaltet den Dark Mode über die Klasse "dark" auf <html> (siehe theme-script.tsx)
    withThemeByClassName({
      themes: { light: "", dark: "dark" },
      defaultTheme: "light",
    }),
  ],
  parameters: {
    // App Router: next/navigation (usePathname, useRouter …) wird gemockt
    nextjs: { appDirectory: true },
    // Hintergründe über die Token-Variablen, damit sie dem gewählten Theme folgen
    backgrounds: {
      options: {
        background: { name: "background", value: "var(--color-background)" },
        card: { name: "card", value: "var(--color-card)" },
        surface: { name: "surface", value: "var(--color-surface)" },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  initialGlobals: { backgrounds: { value: "background" } },
});
