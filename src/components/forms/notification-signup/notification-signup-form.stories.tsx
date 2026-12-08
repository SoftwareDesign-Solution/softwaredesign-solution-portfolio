/**
 * @file notification-signup-form.stories.tsx
 * @description Stories für das Formular zur Termin-Benachrichtigung (Server Action und Turnstile gemockt).
 * @module components/forms/notification-signup/notification-signup-form.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn, mocked } from "storybook/test";

import { createNotificationSignup } from "@/app/actions/create-notification-signup";

import { STORYBOOK_WORKSHOP } from "../../../../.storybook/fixtures/workshops";
import preview from "../../../../.storybook/preview";
import NotificationSignupForm from "./notification-signup-form";

const meta = preview.meta({
  component: NotificationSignupForm,
  args: { workshop: STORYBOOK_WORKSHOP, onClose: fn(), onSuccess: fn(), onError: fn() },
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
});

/**
 * @summary Anmeldung mit Name und E-Mail; nach dem Absenden ruft das Formular
 * `createNotificationSignup` auf und meldet den Erfolg über `onSuccess`.
 */
export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("Vorname"), "Erika");
    await userEvent.type(canvas.getByPlaceholderText("Nachname"), "Mustermann");
    await userEvent.type(canvas.getByPlaceholderText("E-Mail-Adresse"), "erika.mustermann@example.com");
    for (const checkbox of canvas.queryAllByRole("checkbox")) await userEvent.click(checkbox);
    await userEvent.click(canvas.getByRole("button", { name: /Sicherheitsabfrage bestätigen/ }));
    await userEvent.click(canvas.getByRole("button", { name: "Bestätigen" }));
    await expect(createNotificationSignup).toHaveBeenCalledOnce();
    await expect(args.onSuccess).toHaveBeenCalledOnce();
  },
});

/** @summary Server-Fehler: `onError` statt `onSuccess`. */
export const ServerError = meta.story({
  beforeEach() {
    mocked(createNotificationSignup).mockRejectedValue(new Error("Datenbank nicht erreichbar"));
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("Vorname"), "Erika");
    await userEvent.type(canvas.getByPlaceholderText("Nachname"), "Mustermann");
    await userEvent.type(canvas.getByPlaceholderText("E-Mail-Adresse"), "erika.mustermann@example.com");
    for (const checkbox of canvas.queryAllByRole("checkbox")) await userEvent.click(checkbox);
    await userEvent.click(canvas.getByRole("button", { name: /Sicherheitsabfrage bestätigen/ }));
    await userEvent.click(canvas.getByRole("button", { name: "Bestätigen" }));
    await expect(args.onError).toHaveBeenCalledOnce();
  },
});
