/**
 * @file haken-icon.stories.tsx
 * @description Story für das Häkchen-Icon vor Listenpunkten.
 * @module app/workshops/[slug]/_components/haken-icon.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../../.storybook/preview";
import HakenIcon from "./haken-icon";

const meta = preview.meta({
  component: HakenIcon,
});

/** @summary Häkchen in Akzentfarbe vor Lernzielen und Zielgruppen. */
export const Default = meta.story({});

/** @summary Grün und kleiner (`className`), wie bei den Hinweisen in der Buchungs-Sidebar. */
export const Success = meta.story({
  args: { className: "size-4 text-success-600" },
});
