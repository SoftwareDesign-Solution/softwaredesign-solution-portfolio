/**
 * @file abschnitts-navigation.stories.tsx
 * @description Stories für die Sprungnavigation zu den Abschnitten der Workshop-Seite.
 * @module app/workshops/[slug]/_components/abschnitts-navigation.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import AbschnittsNavigation from "./abschnitts-navigation";

const meta = preview.meta({
  component: AbschnittsNavigation,
  args: {
    eintraege: [
      { href: "#ueberblick", label: "Überblick" },
      { href: "#agenda", label: "Agenda" },
      { href: "#zielgruppe", label: "Zielgruppe" },
      { href: "#trainer", label: "Trainer" },
      { href: "#faq", label: "FAQ" },
    ],
  },
});

/** @summary Sprungmarken zu den Abschnitten; WorkshopDetails übergibt nur Abschnitte, die auch angezeigt werden. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    const navigation = canvas.getByRole("navigation", { name: "Abschnitte" });
    await expect(navigation.querySelectorAll("a")).toHaveLength(5);
    await expect(canvas.getByRole("link", { name: "Agenda" })).toHaveAttribute("href", "#agenda");
  },
});

/** @summary Workshop ohne Agenda und Trainer: weniger Einträge. */
export const Reduced = meta.story({
  args: {
    eintraege: [
      { href: "#ueberblick", label: "Überblick" },
      { href: "#faq", label: "FAQ" },
    ],
  },
});
