/**
 * @file turnstile-widget.tsx
 * @description Storybook-Mock des Cloudflare-Turnstile-Widgets: Statt das externe Skript zu laden,
 * zeigt er einen Button, der die Sicherheitsabfrage sofort als gelöst meldet. Registriert in
 * `.storybook/preview.tsx` über `sb.mock`.
 * @module components/forms/shared/__mocks__/turnstile-widget
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { TurnstileRef } from "nextjs-turnstile";

import { forwardRef, useImperativeHandle, useState } from "react";

interface TurnstileWidgetProps {
  onSuccess: (token: string) => void;
  onExpire?: () => void;
}

/** Ersatz für das Turnstile-Widget mit derselben Schnittstelle (Ref mit `reset`). */
const TurnstileWidget = forwardRef<TurnstileRef, TurnstileWidgetProps>(({ onSuccess }, ref) => {
  const [geloest, setGeloest] = useState(false);

  // Die Formulare rufen nach dem Absenden turnstileRef.current?.reset() auf
  useImperativeHandle(ref, () => ({ reset: () => setGeloest(false) }) as unknown as TurnstileRef);

  return (
    <button
      type="button"
      onClick={() => {
        setGeloest(true);
        onSuccess("storybook-turnstile-token");
      }}
      className="rounded-md border border-dashed border-border-strong bg-surface px-4 py-3 text-[13px] text-muted"
    >
      {geloest ? "✓ Sicherheitsabfrage gelöst (Storybook)" : "Sicherheitsabfrage bestätigen (Storybook)"}
    </button>
  );
});

TurnstileWidget.displayName = "TurnstileWidget";

export default TurnstileWidget;
