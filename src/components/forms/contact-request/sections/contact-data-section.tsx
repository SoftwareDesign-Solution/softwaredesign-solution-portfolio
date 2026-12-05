/**
 * @file contact-data-section.tsx
 * @description Formular-Abschnitt des Kontaktformulars für die persönlichen
 * Ansprechpartner-Daten (Anrede, Name, E-Mail).
 * @module components/forms/contact-request/sections/contact-data-section
 * @author Manuel Kübler <mail@softwaredesign-solution.de>
 */

import { Controller, useFormContext } from "react-hook-form";

import { type ContactRequestFormData } from "@/schemas/contact-request.schema";

import ErrorMessage from "../../shared/error-message";
import SectionHeading from "../../shared/section-heading";
import Label from "../../shared/label";
import { Select } from "../../shared/select";
import SelectField from "../../shared/select-field";
import TextField from "../../shared/text-field";

// Statische Anrede-Optionen für das Dropdown
const salutationOptions = [
    {
        label: "Frau",
        value: "Frau",
    },
    {
        label: "Herr",
        value: "Herr",
    },
    {
        label: "Divers",
        value: "Divers",
    },
    {
        label: "Keine Angabe",
        value: "Keine Angabe",
    },
];

/**
 * Formular-Abschnitt des Kontaktformulars für die persönlichen Ansprechpartner-Daten
 * (Anrede, Vorname, Nachname, E-Mail).
 *
 * @returns Den Formular-Abschnitt
 */
export default function ContactDataSection() {
    const {
        control,
        formState: {
            errors,
        },
        register,
    } = useFormContext<ContactRequestFormData>();

    const contactErrors = errors.ansprechpartner;

    return (
        <section>
            <SectionHeading num="03" title="Ansprechpartner" />

            <p className="-mt-2 mb-3.5 text-sm leading-[1.55] text-foreground">
                Damit ich Sie für das Vorgespräch erreiche.
            </p>

            {/* Anrede, Vor- und Nachname nebeneinander, E-Mail darunter */}
            <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-3">

            <div className="mb-4">
                <Label>Anrede</Label>

                {/*
                <SelectField
                    options={salutationOptions}
                    {...register(
                        "ansprechpartner.anrede",
                    )}
                />
                */}

                <Controller
                  control={control}
                  name="ansprechpartner.anrede"
                  render={({ field, fieldState }) => (
                    <Select
                      options={salutationOptions}
                      value={field.value ?? null}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      disabled={field.disabled}
                      error={!!fieldState.error}
                    />
                  )}
                />

                {contactErrors?.anrede?.message && (
                    <ErrorMessage
                        message={
                            contactErrors.anrede.message
                        }
                    />
                )}
            </div>

            <div className="mb-4">
                <Label>Vorname</Label>

                <TextField
                    {...register(
                        "ansprechpartner.vorname",
                    )}
                />

                {contactErrors?.vorname?.message && (
                    <ErrorMessage
                        message={
                            contactErrors.vorname.message
                        }
                    />
                )}
            </div>

            <div className="mb-4">
                <Label>Nachname</Label>

                <TextField
                    {...register(
                        "ansprechpartner.nachname",
                    )}
                />

                {contactErrors?.nachname?.message && (
                    <ErrorMessage
                        message={
                            contactErrors.nachname.message
                        }
                    />
                )}
            </div>

            </div>

            {/* E-Mail und Telefon nebeneinander */}
            <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">

            <div className="mb-4">
                <Label>E-Mail</Label>

                <TextField
                    type="email"
                    {...register(
                        "ansprechpartner.email",
                    )}
                />

                {contactErrors?.email?.message && (
                    <ErrorMessage
                        message={
                            contactErrors.email.message
                        }
                    />
                )}
            </div>

            <div className="mb-4">
                <Label>Telefon (optional)</Label>

                <TextField
                    type="tel"
                    {...register(
                        "ansprechpartner.telefon",
                    )}
                />
            </div>

            </div>
        </section>
    );
}