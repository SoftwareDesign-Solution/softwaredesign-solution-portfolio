/**
 * @file quote-request-form.stories.tsx
 * @description Stories für das komplette Angebotsformular (Server Action und Turnstile gemockt).
 * @module components/forms/quote-request/quote-request-form.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn } from "storybook/test";

import { STORYBOOK_WORKSHOP } from "../../../../.storybook/fixtures/workshops";
import preview from "../../../../.storybook/preview";
import QuoteRequestForm from "./quote-request-form";

const meta = preview.meta({
  component: QuoteRequestForm,
  args: { workshop: STORYBOOK_WORKSHOP, onClose: fn(), onSuccess: fn(), onError: fn() },
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
});

/** @summary Angebotsanfrage mit Terminauswahl; `createQuoteRequest` und Turnstile sind gemockt. */
export const Default = meta.story({});

/** @summary „Termin nach Absprache“ blendet die Themenauswahl ein. */
export const FlexibleDate = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Termin nach Absprache"));
    await expect((await canvas.findAllByText("Setup, Stories und Dokumentation")).length).toBeGreaterThan(0);
  },
});

/** @summary Workshop ohne Termine: direkt mit „Termin nach Absprache“. */
export const WithoutTermine = meta.story({
  args: { workshop: { ...STORYBOOK_WORKSHOP, termine: [] } },
});
