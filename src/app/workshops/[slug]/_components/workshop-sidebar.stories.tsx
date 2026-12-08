/**
 * @file workshop-sidebar.stories.tsx
 * @description Stories für die Buchungs-Sidebar der Workshop-Detailseite.
 * @module app/workshops/[slug]/_components/workshop-sidebar.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect, fn, mocked } from "storybook/test";

import { useModal } from "@/providers/modal-provider";

import { STORYBOOK_WORKSHOP } from "../../../../../.storybook/fixtures/workshops";
import preview from "../../../../../.storybook/preview";
import WorkshopSidebar from "./workshop-sidebar";

// Gemockte Modal-Aktionen; Storybook setzt die Aufrufe vor jeder Story zurück
const modalActions = {
  openBookingModal: fn(),
  openNotificationSignupModal: fn(),
  openQuoteRequestModal: fn(),
  showActionStatus: fn(),
};

const meta = preview.meta({
  component: WorkshopSidebar,
  args: STORYBOOK_WORKSHOP,
  decorators: [
    (Story) => (
      <div className="max-w-[360px]">
        <Story />
      </div>
    ),
  ],
  // Die Buttons öffnen Modals über den ModalProvider; in Storybook ist useModal gemockt
  beforeEach() {
    mocked(useModal).mockReturnValue(modalActions);
  },
});

/**
 * @summary Preis netto/brutto, nächste Termine und Aktionen; „Platz reservieren“ öffnet das
 * Buchungs-Modal mit dem Workshop.
 */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Platz reservieren" }));
    await expect(modalActions.openBookingModal).toHaveBeenCalledOnce();
  },
});

/** @summary Ohne Termine: Reservieren gesperrt, Angebot und Benachrichtigung bleiben möglich. */
export const WithoutTermine = meta.story({
  args: { termine: [] },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Platz reservieren" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Bei neuen Terminen benachrichtigen" }));
    await expect(modalActions.openNotificationSignupModal).toHaveBeenCalledOnce();
  },
});

/** @summary Ohne Preis: „Preis auf Anfrage“. */
export const PriceOnRequest = meta.story({
  args: { preis: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Preis auf Anfrage")).toBeVisible();
  },
});
