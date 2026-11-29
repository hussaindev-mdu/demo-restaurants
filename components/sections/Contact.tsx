"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useState, type ReactNode } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { buttonClass } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IS_STATIC_EXPORT } from "@/lib/base-path";
import { ENQUIRY_TYPES, contactSchema, prettyPhone, type ContactInput, type ContactValues } from "@/lib/contact-schema";
import { DURATION, EASE } from "@/lib/motion";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";

type Status = { kind: "idle" } | { kind: "success"; message: string } | { kind: "error"; message: string };

/**
 * Where the form goes:
 *  - server build (Vercel etc.): POST /api/contact → email via Resend.
 *  - static GitHub Pages build: POST to NEXT_PUBLIC_FORM_ENDPOINT if set
 *    (any service that accepts JSON, e.g. Formspree), otherwise open WhatsApp
 *    with the enquiry pre-filled.
 */
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
const SENT = "Thank you! Your message is on its way. We\u2019ll get back to you soon.";

const enquiryText = (v: ContactValues) =>
  [
    `New enquiry for ${siteConfig.name}`,
    `Type: ${v.enquiryType}`,
    `Name: ${v.name}`,
    `Phone: ${prettyPhone(v.phone)}`,
    v.email && `Email: ${v.email}`,
    v.date && `Date: ${v.date}`,
    v.guests && `Guests / quantity: ${v.guests}`,
    v.message && `Message: ${v.message}`,
  ]
    .filter(Boolean)
    .join("\n");

const fieldClass =
  "mt-2 block w-full rounded-xl border-0 bg-bg px-4 py-3.5 text-base text-cream/92 ring-1 ring-inset ring-line placeholder:text-cream/30 transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-amber aria-[invalid=true]:ring-tomato/80";

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [minDate, setMinDate] = useState<string>();
  useEffect(() => setMinDate(new Date().toLocaleDateString("en-CA")), []);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", email: "", date: "", guests: "", message: "", company: "" },
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus({ kind: "idle" });
    if (values.company) return; // honeypot filled: silently ignore

    // Static hosting without a form service: hand the enquiry to WhatsApp.
    if (IS_STATIC_EXPORT && !FORM_ENDPOINT) {
      window.open(whatsappLink(enquiryText(values)), "_blank", "noopener,noreferrer");
      setStatus({
        kind: "success",
        message: "We\u2019ve opened WhatsApp with your enquiry filled in. Just tap send. Your details are still here if you need them.",
      });
      return;
    }

    try {
      const external = IS_STATIC_EXPORT && FORM_ENDPOINT;
      const res = await fetch(external ? FORM_ENDPOINT : "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(external ? { ...values, company: undefined, _subject: `${values.enquiryType} — ${values.name}` } : values),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<keyof ContactInput, string[]>>;
      };

      if (res.ok && (external || data.ok)) {
        reset();
        setStatus({ kind: "success", message: SENT });
        return;
      }
      if (res.status === 400 && data.fieldErrors) {
        for (const [field, msgs] of Object.entries(data.fieldErrors)) {
          if (msgs?.[0]) setError(field as keyof ContactInput, { type: "server", message: msgs[0] }, { shouldFocus: true });
        }
      }
      // Input is kept as-is on every error path.
      setStatus({ kind: "error", message: data.error ?? "Something went wrong sending your message." });
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the server. Please check your connection and try again." });
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="warm-surface relative py-24 md:py-36">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <p className="label">Contact &amp; party orders</p>
          <h2 id="contact-title" className="mt-4 text-4xl font-extrabold leading-[0.95] sm:text-5xl md:text-6xl">
            Feeding a crowd? <span className="text-amber">Let&rsquo;s talk.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed md:text-lg">
            Table reservations, birthday and office parties, bulk orders and catering. Tell us what you need and we&rsquo;ll get back to you,
            usually within a day.
          </p>
          <p className="mt-8 text-sm">
            In a hurry? Call{" "}
            <a href={telLink()} className="font-semibold text-cream/90 underline underline-offset-4 hover:text-amber">
              {siteConfig.phone}
            </a>{" "}
            or{" "}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-cream/90 underline underline-offset-4 hover:text-amber">
              message us on WhatsApp
            </a>
            .
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 rounded-2xl bg-surface-2/60 p-6 ring-1 ring-line sm:grid-cols-2 md:p-9" aria-describedby="form-note">
            <p id="form-note" className="text-xs text-cream/60 sm:col-span-2">
              Fields marked <span aria-hidden="true" className="text-amber">*</span>
              <span className="sr-only">with an asterisk</span> are required.
            </p>

            <Field label="Name" required error={errors.name}>
              {(p) => <input {...p} {...register("name")} type="text" autoComplete="name" className={fieldClass} />}
            </Field>

            <Field label="Mobile number" required error={errors.phone} hint="Indian mobile">
              {(p) => <input {...p} {...register("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" className={fieldClass} />}
            </Field>

            <Field label="Email" error={errors.email} hint="Optional">
              {(p) => <input {...p} {...register("email")} type="email" autoComplete="email" placeholder="you@example.com" className={fieldClass} />}
            </Field>

            <Field label="Enquiry type" required error={errors.enquiryType}>
              {(p) => (
                <select {...p} {...register("enquiryType")} defaultValue="" className={`${fieldClass} appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23F5A623%22%20stroke-width=%222%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}>
                  <option value="" disabled>
                    Choose one…
                  </option>
                  {ENQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              )}
            </Field>

            <Field label="Date" error={errors.date}>
              {(p) => <input {...p} {...register("date")} type="date" min={minDate} className={`${fieldClass} [color-scheme:dark]`} />}
            </Field>

            <Field label="Guests or quantity" error={errors.guests}>
              {(p) => <input {...p} {...register("guests")} type="text" inputMode="numeric" pattern="[0-9]*" placeholder="e.g. 25" className={fieldClass} />}
            </Field>

            <div className="sm:col-span-2">
              <Field label="Message" error={errors.message}>
                {(p) => <textarea {...p} {...register("message")} rows={5} placeholder="Tell us about your event, order or feedback." className={`${fieldClass} resize-y`} />}
              </Field>
            </div>

            {/* Honeypot: invisible to people, tempting to bots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Company
                <input {...register("company")} type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
              <button type="submit" disabled={isSubmitting} aria-disabled={isSubmitting} className={buttonClass("primary", "lg", "sm:w-auto")}>
                {isSubmitting ? (
                  <>
                    <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-bg/30 border-t-bg" />
                    Sending…
                  </>
                ) : IS_STATIC_EXPORT && !FORM_ENDPOINT ? (
                  "Send via WhatsApp"
                ) : (
                  "Send enquiry"
                )}
              </button>

              <div aria-live="polite" role="status" className="min-h-6 text-sm">
                <AnimatePresence mode="wait">
                  {status.kind === "success" && (
                    <motion.p key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: DURATION.fast, ease: EASE }} className="font-medium text-[#7fd49b]">
                      {status.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div role="alert" className="sm:col-span-2 empty:hidden">
              {status.kind === "error" && (
                <p className="rounded-xl bg-tomato/10 px-4 py-3 text-sm text-[#ff8a75] ring-1 ring-inset ring-tomato/40">
                  {status.message} Your details are still here, so you can try again, or call us on{" "}
                  <a href={telLink()} className="font-semibold underline underline-offset-2">
                    {siteConfig.phone}
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

type FieldA11yProps = { id: string; "aria-invalid": boolean; "aria-describedby"?: string; "aria-required"?: boolean };

function Field({
  label,
  required,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  error?: FieldError;
  hint?: string;
  children: (p: FieldA11yProps) => ReactNode;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-sm font-medium text-cream/85">
        <span>
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-amber">
              *
            </span>
          )}
        </span>
        {hint && (
          <span id={hintId} className="text-xs font-normal text-cream/60">
            {hint}
          </span>
        )}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": describedBy, "aria-required": required || undefined })}
      {error?.message && (
        <p id={errorId} className="mt-2 text-sm text-[#ff8a75]">
          {error.message}
        </p>
      )}
    </div>
  );
}
