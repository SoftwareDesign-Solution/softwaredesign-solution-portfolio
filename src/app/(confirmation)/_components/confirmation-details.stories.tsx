/**
 * @file confirmation-details.stories.tsx
 * @description Story für die Detail-Liste auf den Bestätigungsseiten.
 * @module app/(confirmation)/_components/confirmation-details.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../.storybook/preview";
import ConfirmationDetails from "./confirmation-details";

const meta = preview.meta({
  component: ConfirmationDetails,
  args: {
    items: [
      { label: "Workshop", value: "Storybook" },
      { label: "Termin", value: "11.–13. Mai 2027" },
      { label: "E-Mail", value: "erika.mustermann@example.com" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
});

/** @summary Begriff-Wert-Liste mit den Eckdaten der bestätigten Anfrage oder Anmeldung. */
export const Default = meta.story({});
