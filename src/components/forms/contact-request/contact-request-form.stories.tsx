/**
 * @file contact-request-form.stories.tsx
 * @description Story für das komplette Kontaktformular der Anfrage-Seite (Server Action und Turnstile gemockt).
 * @module components/forms/contact-request/contact-request-form.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { fn, mocked } from "storybook/test";

import { useModal } from "@/providers/modal-provider";

import preview from "../../../../.storybook/preview";
import ContactRequestForm from "./contact-request-form";

const meta = preview.meta({
  component: ContactRequestForm,
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
  // Das Ergebnis zeigt das Formular über den ModalProvider an; in Storybook ist useModal gemockt
  beforeEach() {
    mocked(useModal).mockReturnValue({
      openBookingModal: fn(),
      openNotificationSignupModal: fn(),
      openQuoteRequestModal: fn(),
      showActionStatus: fn(),
    });
  },
});

/** @summary Kontaktformular der Seite /anfrage mit allen Abschnitten; `sendContactRequest` ist gemockt. */
export const Default = meta.story({});
