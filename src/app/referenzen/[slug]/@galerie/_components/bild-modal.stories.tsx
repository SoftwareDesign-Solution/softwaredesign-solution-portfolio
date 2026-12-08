/**
 * @file bild-modal.stories.tsx
 * @description Story für das Modal, das ein Projektbild über der Projektseite öffnet (Intercepting Route).
 * @module app/referenzen/[slug]/@galerie/_components/bild-modal.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, within } from "storybook/test";

import preview from "../../../../../../.storybook/preview";
import BildModal from "./bild-modal";

const meta = preview.meta({
  component: BildModal,
  args: {
    title: "Startseite",
    children: <div className="p-6 text-sm text-muted">Hier steht die Bildansicht.</div>,
  },
  parameters: {
    layout: "fullscreen",
    // Portal über die ganze Seite – in der Doku je Story ein eigenes iframe
    docs: { story: { inline: false, iframeHeight: "420px" } },
  },
});

/** @summary Bild-Modal; Schließen führt per `router.back()` zurück zur Projektseite. */
export const Default = meta.story({
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement.ownerDocument.body).getByRole("dialog")).toHaveTextContent("Startseite");
  },
});
