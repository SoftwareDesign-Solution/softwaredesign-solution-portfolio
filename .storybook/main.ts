/**
 * @file main.ts
 * @description Storybook-Hauptkonfiguration: Framework, Addons und Fundorte der Stories.
 * @module .storybook/main
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { defineMain } from "@storybook/nextjs-vite/node";

export default defineMain({
  // Stories liegen direkt neben ihren Komponenten (colocated)
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes",
  ],
  // Vite-Variante statt Webpack: Voraussetzung für Story-Tests mit Vitest und die Storybook-Skills
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../public"],
});
