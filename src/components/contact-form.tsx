"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { profile } from "@/content/profile";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "success" | "mailto" | "error";

const empty: Fields = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Public access key from web3forms.com. It only allows sending to the inbox it was created for.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(fields.email.trim())) errors.email = "Please enter a valid email address.";
  if (fields.message.trim().length < 20) errors.message = "A few more words, please (20 characters minimum).";
  if (fields.message.length > 3000) errors.message = "Please keep the message under 3000 characters.";
  return errors;
}

export function ContactForm() {
  const formId = useId();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  function update(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const name = event.target.name as keyof Fields;
    const next = { ...fields, [name]: event.target.value };
    setFields(next);
    if (touched[name]) setErrors(validate(next));
    if (status === "error" || status === "success" || status === "mailto") setStatus("idle");
  }

  function blur(name: keyof Fields) {
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors(validate(fields));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validate(fields);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    // Honeypot: real visitors never see or fill this field.
    const honeypot = (form.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    if (honeypot) return;

    const subject = fields.subject.trim() || `Portfolio contact from ${fields.name.trim()}`;

    if (!WEB3FORMS_KEY) {
      // No form service configured: hand the message to the visitor's mail app instead.
      const body = `${fields.message.trim()}\n\n${fields.name.trim()} <${fields.email.trim()}>`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: `${fields.name.trim()} (portfolio)`,
          name: fields.name.trim(),
          email: fields.email.trim(),
          replyto: fields.email.trim(),
          message: fields.message.trim(),
        }),
      });
      const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
      if (!response.ok || !result?.success) throw new Error("Form service rejected the message");
      setStatus("success");
      setFields(empty);
      setTouched({});
      setErrors({});
    } catch {
      setStatus("error");
    }
  }

  const field = (name: keyof Fields) => ({
    id: `${formId}-${name}`,
    name,
    value: fields[name],
    onChange: update,
    onBlur: () => blur(name),
    "aria-invalid": touched[name] && errors[name] ? true : undefined,
    "aria-describedby": touched[name] && errors[name] ? `${formId}-${name}-error` : undefined,
  });

  const inputClass =
    "peer w-full rounded-2xl border border-line bg-bg px-4 pt-6 pb-2.5 text-base text-fg outline-none transition-colors placeholder:text-muted/50 hover:border-line-strong focus:border-fg aria-invalid:border-accent";
  const labelClass =
    "pointer-events-none absolute top-2 left-4 font-mono text-[10px] tracking-[0.18em] text-muted uppercase";

  return (
    <form noValidate onSubmit={submit} className="space-y-4" aria-describedby={`${formId}-status`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <FieldShell error={touched.name ? errors.name : undefined} errorId={`${formId}-name-error`}>
          <input {...field("name")} type="text" autoComplete="name" placeholder="Your name" className={inputClass} required />
          <label htmlFor={`${formId}-name`} className={labelClass}>Name *</label>
        </FieldShell>
        <FieldShell error={touched.email ? errors.email : undefined} errorId={`${formId}-email-error`}>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" className={inputClass} required />
          <label htmlFor={`${formId}-email`} className={labelClass}>Email *</label>
        </FieldShell>
      </div>
      <FieldShell>
        <input {...field("subject")} type="text" placeholder="Internship opportunity" className={inputClass} maxLength={140} />
        <label htmlFor={`${formId}-subject`} className={labelClass}>Subject</label>
      </FieldShell>
      <FieldShell error={touched.message ? errors.message : undefined} errorId={`${formId}-message-error`}>
        <textarea {...field("message")} rows={6} placeholder="Tell me about the role or project" className={`${inputClass} resize-y`} required />
        <label htmlFor={`${formId}-message`} className={labelClass}>Message *</label>
      </FieldShell>

      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-accent py-3.5 pr-3.5 pl-6 font-medium text-accent-fg transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send message"}
          <span className="grid size-8 place-items-center rounded-full bg-accent-fg/15">
            {status === "sending" ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
            )}
          </span>
        </button>
        <p className="text-xs text-muted">* Required. Replies within a couple of days.</p>
      </div>

      <div id={`${formId}-status`} role="status" aria-live="polite">
        <AnimatePresence mode="wait">
          {status === "success" || status === "mailto" || status === "error" ? (
            <motion.p
              key={status}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                status === "error" ? "border-accent/40 bg-accent-soft text-fg" : "border-line bg-bg text-fg"
              }`}
            >
              {status === "error" ? (
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              )}
              <span>
                {status === "success" && "Thanks, your message is on its way. I'll get back to you soon."}
                {status === "mailto" && "Your email app should now be open with the message ready to send."}
                {status === "error" && (
                  <>
                    Something went wrong while sending. Please try again, or email me directly at{" "}
                    <a href={`mailto:${profile.email}`} className="font-medium underline underline-offset-4">
                      {profile.email}
                    </a>
                    .
                  </>
                )}
              </span>
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}

function FieldShell({ children, error, errorId }: { children: ReactNode; error?: string; errorId?: string }) {
  return (
    <div>
      <div className="relative">{children}</div>
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={errorId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden pt-1.5 pl-4 text-sm text-accent"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
