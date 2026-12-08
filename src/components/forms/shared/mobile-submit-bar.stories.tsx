/**
 * @file mobile-submit-bar.stories.tsx
 * @description Stories für die klebende Absende-Leiste mit Gesamtpreis in Buchungs- und Angebotsformular.
 * @module components/forms/shared/mobile-submit-bar.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { expect } from "storybook/test";

import type { Workshop } from "@/types/workshop";

import preview from "../../../../.storybook/preview";
import { withForm } from "../../../../.storybook/with-form";
import MobileSubmitBar from "./mobile-submit-bar";

// Minimaler Workshop: Für den Gesamtpreis zählen nur Preis und Teilnehmerzahl
const WORKSHOP: Workshop = { id: 1, slug: "storybook", titel: "Storybook", preis: 1490, dauer: 3, active: true };

const meta = preview.meta({
  component: MobileSubmitBar,
  args: {
    workshop: WORKSHOP,
    buttonLabel: "Verbindlich buchen",
    hint: "Bitte Pflichtfelder ausfüllen, AGB bestätigen und Sicherheitsabfrage lösen.",
  },
  decorators: [withForm],
  parameters: {
    form: { defaultValues: { teilnehmerzahl: 2, consent: false, turnstile: { token: "" } } },
  },
});

/**
 * @summary Gesamtpreis inkl. USt. für die gewählte Teilnehmerzahl (hier 2 × 1.490 € + 19 %);
 * deaktiviert, solange Zustimmung oder Sicherheitsabfrage fehlen.
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/3\.546,20/)).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Verbindlich buchen" })).toBeDisabled();
  },
});

/** @summary Zustimmung erteilt und Sicherheitsabfrage gelöst: Absenden möglich. */
export const Ready = meta.story({
  parameters: { form: { defaultValues: { consent: true, turnstile: { token: "token" } } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Verbindlich buchen" })).toBeEnabled();
  },
});

/** @summary Mit eingelöstem Gutschein: Der Rabatt wird vor der USt. abgezogen. */
export const WithDiscount = meta.story({
  args: { discount: { amount: 298, label: "CODE2027 (10 %)" } },
  play: async ({ canvas }) => {
    // (2 × 1.490 € − 298 €) × 1,19
    await expect(canvas.getByText(/3\.191,58/)).toBeVisible();
  },
});

/** @summary Angebotsanfrage mit angepasstem Themenumfang: „Gesamt (vorläufig)“. */
export const Preliminary = meta.story({
  args: { buttonLabel: "Angebot anfordern", totalLabel: "Gesamt (vorläufig)", hint: "Unverbindlich anfordern · Angebot kommt per E-Mail" },
});

/** @summary Mobil: Hinweistext ausgeblendet, nur Preis und Button. */
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});
