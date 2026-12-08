/**
 * @file with-form.tsx
 * @description Storybook-Decorator, der Formular-Abschnitte in ein react-hook-form-Formular
 * mit `FormProvider` einbettet. Startwerte und vorgegebene Fehler kommen aus `parameters.form`.
 * @module .storybook/with-form
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import type { Decorator } from "@storybook/nextjs-vite";
import type { ReactNode } from "react";

import { useEffect } from "react";
import { type FieldValues, FormProvider, type Path, useForm } from "react-hook-form";

/** Inhalt von `parameters.form` einer Story, siehe {@link withForm}. */
export interface FormParameters {
  /** Startwerte des Formulars, z. B. vorausgefüllte Adresse. */
  defaultValues?: FieldValues;
  /** Feldpfad → Fehlermeldung; wird nach dem ersten Rendern per `setError` gesetzt. */
  errors?: Record<string, string>;
}

/** Hält das Formular für die Story; eigene Komponente, weil Hooks nicht direkt im Decorator laufen dürfen. */
function FormHarness({ children, defaultValues, errors }: FormParameters & { children: ReactNode }) {
  const methods = useForm({ defaultValues });
  const { setError } = methods;

  // Fehler erst nach dem Mount setzen, damit sie wie nach einer fehlgeschlagenen Validierung erscheinen
  useEffect(() => {
    for (const [name, message] of Object.entries(errors ?? {})) {
      setError(name as Path<FieldValues>, { type: "manual", message });
    }
  }, [errors, setError]);

  return (
    <FormProvider {...methods}>
      {/* Gleicher Container wie in den echten Formularen, damit die mobile-form:-Variante greift */}
      <form className="mobile-form max-w-3xl" noValidate onSubmit={(e) => e.preventDefault()}>
        {children}
      </form>
    </FormProvider>
  );
}

/**
 * Decorator für Formular-Abschnitte, die über `useFormContext` auf ein umgebendes Formular zugreifen.
 * Startwerte und Fehler setzt jede Story über `parameters: { form: { defaultValues, errors } }` –
 * so gibt es auch bei Story-eigenen Werten nur ein einziges Formular.
 */
export const withForm: Decorator = (Story, { parameters }) => {
  const { defaultValues, errors } = (parameters.form ?? {}) as FormParameters;
  return (
    <FormHarness defaultValues={defaultValues} errors={errors}>
      <Story />
    </FormHarness>
  );
};
