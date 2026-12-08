/**
 * @file confirmation-status.stories.tsx
 * @description Stories für die Statusseite nach Klick auf einen Bestätigungslink (Double-Opt-In).
 * @module app/(confirmation)/_components/confirmation-status.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import preview from "../../../../.storybook/preview";
import ConfirmationDetails from "./confirmation-details";
import ConfirmationStatus from "./confirmation-status";

const meta = preview.meta({
  component: ConfirmationStatus,
  args: {
    eyebrow: "Angebotsanfrage",
    title: "Anfrage bestätigt",
    description: "Vielen Dank! Ihre Anfrage ist eingegangen. Das Angebot erhalten Sie in Kürze per E-Mail.",
  },
  parameters: { layout: "fullscreen" },
});

/** @summary Erfolgreich bestätigt, mit Zusammenfassung der Anfrage als Kinder. */
export const Confirmed = meta.story({
  args: {
    children: (
      <ConfirmationDetails
        items={[
          { label: "Workshop", value: "Storybook" },
          { label: "Termin", value: "11.–13. Mai 2027" },
          { label: "Teilnehmer", value: "3" },
        ]}
      />
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Anfrage bestätigt" })).toBeVisible();
  },
});

/** @summary Link ungültig oder Anfrage nicht gefunden. */
export const NotFound = meta.story({
  args: {
    title: "Nicht gefunden",
    description: "Diese Angebotsanfrage wurde nicht gefunden oder der Link ist ungültig.",
  },
});

/** @summary Abmeldung von der Termin-Benachrichtigung. */
export const Unsubscribed = meta.story({
  args: {
    eyebrow: "Termin-Benachrichtigung",
    title: "Abgemeldet",
    description: "Sie erhalten keine Benachrichtigungen mehr zu neuen Terminen dieses Workshops.",
  },
});
