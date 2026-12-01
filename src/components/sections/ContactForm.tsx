"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import styles from "./Contact.module.css";

type ContactFormProps = {
  submitLabel: string;
};

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

/**
 * Inquiry form. Name, email and message are required; phone and budget are optional.
 * The first field has id "contact-name" so "Start a project" can focus it.
 */
export function ContactForm({ submitLabel }: ContactFormProps) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    setStatus({ kind: "sending" });
    // TODO: send the form (an API route, Cloudflare Worker or form service) and show the result.
    // Until then nothing is sent, and the visitor is told so rather than shown a false success.
    setStatus({
      kind: "error",
      message: "The form isn't connected yet, so this message wasn't sent.",
    });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <Field id="contact-name" name="name" label="Name" required autoComplete="name" />
        <Field id="contact-email" name="email" label="Email" type="email" required autoComplete="email" />
        <div className={styles.full}>
          <label htmlFor="contact-message" className={styles.label}>
            Message <span className={styles.hint}>(required)</span>
          </label>
          <textarea id="contact-message" name="message" required rows={5} className={styles.textarea} />
        </div>
        <Field id="contact-phone" name="phone" label="Phone" type="tel" autoComplete="tel" />
        <Field id="contact-budget" name="budget" label="Budget" />
      </div>

      <Button type="submit" size="lg" className={styles.submit} disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : submitLabel}
      </Button>

      <p className={styles.status} role="status" aria-live="polite">
        {status.kind === "done" && "Thanks. We'll be in touch soon."}
        {status.kind === "error" && status.message}
      </p>
    </form>
  );
}

type FieldProps = {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
};

function Field({ id, name, label, type = "text", required = false, autoComplete }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label} <span className={styles.hint}>({required ? "required" : "optional"})</span>
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className={styles.input}
      />
    </div>
  );
}
