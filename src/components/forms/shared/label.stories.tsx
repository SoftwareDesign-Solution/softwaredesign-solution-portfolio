/**
 * @file label.stories.tsx
 * @description Story für das Feld-Label der Formulare.
 * @module components/forms/shared/label.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../../.storybook/preview";
import Label from "./label";

const meta = preview.meta({
  component: Label,
  args: { children: "Firma *" },
});

/** @summary Beschriftung über einem Formularfeld; Pflichtfelder mit „*“. */
export const Default = meta.story({});

/** @summary Mit `htmlFor` und Feld darunter, damit ein Klick aufs Label das Feld fokussiert. */
export const WithField = meta.story({
  args: { htmlFor: "firma" },
  render: (args) => (
    <div className="max-w-sm">
      <Label {...args} />
      <input id="firma" className="w-full rounded-md border border-border bg-card px-3 py-2.5 text-[14px]" />
    </div>
  ),
});
