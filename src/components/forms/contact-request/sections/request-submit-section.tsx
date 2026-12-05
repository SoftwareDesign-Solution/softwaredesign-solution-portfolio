/**
 * @file request-submit-section.tsx
 * @description Formular-Abschnitt des Kontaktformulars für Herkunftsquelle,
 * Datenschutz-Zustimmung, Turnstile und Submit-Button.
 * @module components/forms/contact-request/sections/request-submit-section
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import Link from "next/link";
import { type TurnstileRef } from "nextjs-turnstile";
import { type RefObject } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import Button from "@/components/ui/button";
import { type ContactRequestFormData } from "@/schemas/contact-request.schema";

import ErrorMessage from "../../shared/error-message";
import Label from "../../shared/label";
import TurnstileWidgetSection from "../../shared/sections/turnstile-widget-section";
import { Select } from "../../shared/select";
import SelectField from "../../shared/select-field";

// Button-Beschriftung je Anfrage-Art
const BUTTON_TEXT: Record<ContactRequestFormData["anfrageArt"], string> = {
    beratung: "Beratung anfragen",
    projekt: "Projekt anfragen",
    workshop: "Schulung anfragen",
};

// Statische Optionen für "Wie sind Sie auf mich aufmerksam geworden?"
const sourceOptions = [
    {
        label: "Nicht angegeben",
        value: "None",
    },
    {
        label: "Konferenz",
        value: "Conference",
    },
    {
        label: "Meetup",
        value: "Meetup",
    },
    {
        label: "Persönliche Empfehlung",
        value: "PersonalRecommendation",
    },
    {
        label: "LinkedIn",
        value: "LinkedIn",
    },
];

/** Props für {@link RequestSubmitSection}. */
interface RequestSubmitSectionProps {
    /** Ref auf das Turnstile-Widget, damit das Formular es nach dem Absenden zurücksetzen kann. */
    turnstileRef: RefObject<TurnstileRef | null>;
}

/**
 * Abschließender Formular-Abschnitt des Kontaktformulars: Herkunftsquelle,
 * Datenschutz-Zustimmung, Turnstile-Sicherheitsabfrage und Submit-Button.
 *
 * @param props - Siehe {@link RequestSubmitSectionProps}
 * @returns Den Formular-Abschnitt
 */
export default function RequestSubmitSection({
    turnstileRef,
}: RequestSubmitSectionProps) {
    const {
        control,
        formState: {
            errors,
            isSubmitting,
        },
        register,
    } = useFormContext<ContactRequestFormData>();

    const anfrageArt = useWatch({
        control,
        name: "anfrageArt",
    });

    return (
        <section className="border-t border-border pt-7">
            <div className="mb-4.5 max-w-90">
                <Label>
                    Wie sind Sie auf mich aufmerksam
                    geworden?{" "}
                    <span className="text-error-700">*</span>
                </Label>

                {/*
                <SelectField
                    options={sourceOptions}
                    {...register("source")}
                />
                */}

                <Controller
  control={control}
  name="source"
  render={({ field, fieldState }) => (
    <Select
      options={sourceOptions}
      value={field.value ?? null}
      onChange={field.onChange}
      onBlur={field.onBlur}
      disabled={field.disabled}
      error={!!fieldState.error}
    />
  )}
/>

                {errors.source?.message && (
                    <ErrorMessage
                        message={errors.source.message}
                    />
                )}
            </div>

            <label className="flex cursor-pointer select-none items-start gap-2.5 text-[13.5px] leading-[1.55] text-foreground">
                <input
                    className="mt-0.5 h-4 w-4 accent-primary-700"
                    type="checkbox"
                    {...register("acceptDataProcessing")}
                />

                <span>
                    Ich erkläre mich damit einverstanden, dass
                    die obenstehenden Daten zur Bearbeitung
                    meiner Anfrage gespeichert werden. Hinweise
                    zur Datenverarbeitung finden sich in der{" "}
                    <Link
                        className="border-b border-primary-700 text-primary-700 no-underline"
                        href="/datenschutz"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        Datenschutzerklärung
                    </Link>
                    .
                </span>
            </label>

            {errors.acceptDataProcessing?.message && (
                <ErrorMessage
                    message={
                        errors.acceptDataProcessing.message
                    }
                />
            )}

            <TurnstileWidgetSection
                turnstileRef={turnstileRef}
            />

            <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button
                    isSubmitting={isSubmitting}
                    size="lg"
                    type="submit"
                    variant="primary"
                >
                    {BUTTON_TEXT[anfrageArt] ?? "Anfrage absenden"}
                </Button>

                <span className="text-[13px] text-muted">Unverbindlich · Antwort per E-Mail</span>
            </div>
        </section>
    );
}