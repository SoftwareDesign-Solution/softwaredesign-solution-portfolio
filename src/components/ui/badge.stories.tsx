/**
 * @file badge.stories.tsx
 * @description Stories für das Info-Badge in Karten-Headern.
 * @module components/ui/badge.stories
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import preview from "../../../.storybook/preview";
import Badge from "./badge";

const meta = preview.meta({
  component: Badge,
});

/** @summary Kurzinfo in einer Workshop-Karte, z. B. die Dauer. */
export const Default = meta.story({
  args: { children: "3 Tage" },
});

/**
 * @summary Mehrere Badges nebeneinander, wie im Header der Workshop-Karte (Dauer und Sprache).
 */
export const InWorkshopCard = meta.story({
  render: () => (
    <div className="flex gap-2">
      <Badge>3 Tage</Badge>
      <Badge>Deutsch</Badge>
    </div>
  ),
});

/**
 * @summary Im Flex-Layout mit `shrink-0`, damit lange Texte daneben das Badge nicht stauchen
 * (z. B. Branche auf der Referenzen-Seite).
 */
export const InFlexLayout = meta.story({
  render: () => (
    <div className="flex max-w-xs items-start justify-between gap-3">
      <h3 className="text-[15px] font-semibold text-foreground">Webanwendung für die Lagerverwaltung eines Großhändlers</h3>
      <Badge className="shrink-0">Handel</Badge>
    </div>
  ),
});
