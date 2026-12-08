/**
 * @file action-status-modal.stories.tsx
 * @description Stories für das Erfolgs-/Fehler-Modal nach einer Formular-Aktion.
 * @module components/modals/action-status-modal.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn, within } from "storybook/test";

import preview from "../../../.storybook/preview";
import ActionStatusModal from "./action-status-modal";

const meta = preview.meta({
  component: ActionStatusModal,
  args: {
    open: true,
    onClose: fn(),
    variant: "success",
    kicker: "Buchung eingegangen",
    heading: () => "Vielen Dank für Ihre Buchung.",
    body: () =>
      "Sie erhalten in Kürze eine Bestätigung per E-Mail. Die Rechnung und die Zugangsdaten folgen rechtzeitig vor dem Workshop.",
    meta: [
      { label: "Workshop", value: "Storybook" },
      { label: "Termin", value: "11.–13.05.2027" },
      { label: "Teilnehmer", value: "3" },
    ],
  },
  parameters: {
    layout: "fullscreen",
    // Rendert per Portal über die ganze Seite – in der Doku deshalb je Story ein eigenes iframe
    docs: { story: { inline: false, iframeHeight: "520px" } },
  },
});

/**
 * @summary Erfolg nach dem Absenden (Buchung, Angebots- oder Kontaktanfrage) mit
 * Zusammenfassung als Meta-Zeile; „Schließen“ ruft `onClose` auf.
 */
export const Success = meta.story({
  play: async ({ args, canvasElement, userEvent }) => {
    // Portal in document.body: außerhalb des Story-Canvas suchen
    const body = within(canvasElement.ownerDocument.body);
    await expect(body.getByRole("heading", { name: "Vielen Dank für Ihre Buchung." })).toBeVisible();
    await expect(body.getByText("Workshop: Storybook")).toBeVisible();
    await userEvent.click(body.getByRole("button", { name: "Schließen" }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
});

/** @summary Fehler beim Absenden, z. B. wenn der Server nicht erreichbar war; ohne Meta-Zeile. */
export const ErrorState = meta.story({
  name: "Error",
  args: {
    variant: "error",
    kicker: "Buchung nicht abgeschlossen",
    heading: () => "Das hat leider nicht geklappt.",
    body: () =>
      "Ihre Buchung konnte nicht gespeichert werden. Bitte versuchen Sie es in einigen Minuten erneut oder schreiben Sie mir eine E-Mail.",
    meta: undefined,
  },
});

/** @summary Kurzer Erfolg ohne Meta-Daten, z. B. nach der Anmeldung zur Termin-Benachrichtigung. */
export const WithoutMeta = meta.story({
  args: {
    kicker: "Fast geschafft",
    heading: () => "Bitte bestätigen Sie Ihre E-Mail-Adresse.",
    body: () => "Wir haben Ihnen einen Bestätigungslink geschickt. Erst danach werden Sie benachrichtigt.",
    meta: undefined,
  },
});
