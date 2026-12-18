import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Send, Phone, MessageCircle, RotateCcw, PartyPopper } from "lucide-react";
import {
  enquirySchema,
  CENTRE_OPTIONS,
  PROGRAMME_OPTIONS,
  todayISO,
  EMPTY_FORM,
  type EnquiryInput,
  type EnquiryData,
} from "../../lib/validation";
import { submitEnquiry } from "../../lib/submit";
import { subscribePreselection } from "../../lib/enquirySelection";
import { CONTACTS, whatsappUrl } from "../../config/contacts";

const inputCls =
  "h-12 w-full rounded-2xl border border-cream bg-white px-4 text-base text-ink placeholder:text-ink-muted/60 focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/40";
const errorCls = "mt-1.5 text-sm font-semibold text-coral-deep";

type ServerState =
  | { kind: "idle" }
  | { kind: "error"; message: string }
  | { kind: "success"; summary: Record<string, string | number> };

/**
 * The full enquiry form (validation + submission + honest error/success
 * states). Reused in the #enquiry section and in the delayed 15s popup.
 */
export function EnquiryForm() {
  const [serverState, setServerState] = useState<ServerState>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, EnquiryData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: EMPTY_FORM,
    mode: "onTouched",
  });

  const formRef = useRef<HTMLFormElement>(null);

  // Programme pre-selection coming from the "Know More" modals
  useEffect(() => {
    const unsub = subscribePreselection((programme) => {
      setValue("programme", programme as EnquiryInput["programme"], {
        shouldValidate: true,
      });
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return unsub;
  }, [setValue]);

  // Focus the first invalid field on failed validation (RHF invalid callback)
  const focusFirstInvalid = () => {
    const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
    first?.focus();
  };

  const onSubmit = handleSubmit(async (data) => {
    setServerState({ kind: "idle" });
    const result = await submitEnquiry(data as EnquiryData);
    if (result.ok && result.summary) {
      setServerState({ kind: "success", summary: result.summary });
      reset(EMPTY_FORM);
    } else {
      setServerState({
        kind: "error",
        message: result.message ?? "Something went wrong. Please try again.",
      });
    }
  }, focusFirstInvalid);

  const err = (msg?: string, id?: string) =>
    msg ? (
      <p id={id} className={errorCls} role="alert">
        {msg}
      </p>
    ) : null;

  return (
    <div className="rounded-card bg-white p-6 shadow-lift sm:p-10">
      <AnimatePresence mode="wait">
        {serverState.kind === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-6 text-center"
            role="status"
          >
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint-soft motion-safe:animate-floaty">
              <PartyPopper className="h-8 w-8 text-mint" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
              Your consultation request is in!
            </h3>
            <p className="mt-2 text-ink-muted">
              Thank you, {String(serverState.summary.parentName ?? "")}. We've
              received your enquiry for{" "}
              <strong>{String(serverState.summary.childName ?? "your child")}</strong>{" "}
              ({String(serverState.summary.childAge ?? "")} yrs) —{" "}
              {String(serverState.summary.programme ?? "")} at{" "}
              {String(serverState.summary.centre ?? "")}.
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm text-ink-muted">
              <strong>What happens next:</strong> our team reviews every
              enquiry personally and will reach out to you on the phone
              number you shared to plan a consultation. Prefer to talk
              right away? Call or WhatsApp us anytime.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${CONTACTS.phonePrimaryRaw}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-sky px-6 font-bold text-ink"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call us
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-mint px-6 font-bold text-ink"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-busy={isSubmitting}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Parent Name */}
              <div>
                <label htmlFor="parentName" className="mb-1.5 block text-sm font-bold text-ink">
                  Parent Name <span className="text-coral-deep">*</span>
                </label>
                <input
                  id="parentName"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Priya Ramesh"
                  aria-required="true"
                  aria-invalid={!!errors.parentName}
                  aria-describedby={errors.parentName ? "parentName-error" : undefined}
                  className={inputCls}
                  {...register("parentName")}
                />
                {err(errors.parentName?.message, "parentName-error")}
              </div>

              {/* Child's Name */}
              <div>
                <label htmlFor="childName" className="mb-1.5 block text-sm font-bold text-ink">
                  Child's Name <span className="text-coral-deep">*</span>
                </label>
                <input
                  id="childName"
                  type="text"
                  placeholder="e.g. Aarav"
                  aria-required="true"
                  aria-invalid={!!errors.childName}
                  aria-describedby={errors.childName ? "childName-error" : undefined}
                  className={inputCls}
                  {...register("childName")}
                />
                {err(errors.childName?.message, "childName-error")}
              </div>

              {/* Child's Age */}
              <div>
                <label htmlFor="childAge" className="mb-1.5 block text-sm font-bold text-ink">
                  Child's Age <span className="text-coral-deep">*</span>
                </label>
                <input
                  id="childAge"
                  type="number"
                  inputMode="numeric"
                  min={2}
                  max={16}
                  placeholder="e.g. 7"
                  aria-required="true"
                  aria-invalid={!!errors.childAge}
                  aria-describedby={errors.childAge ? "childAge-error" : undefined}
                  className={inputCls}
                  {...register("childAge")}
                />
                {err(errors.childAge?.message, "childAge-error")}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-ink">
                  Phone <span className="text-coral-deep">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g. 98765 43210"
                  aria-required="true"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={inputCls}
                  {...register("phone")}
                />
                {err(errors.phone?.message, "phone-error")}
              </div>

              {/* Email */}
              <div className="sm:col-span-2">
                <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-ink">
                  Email <span className="text-coral-deep">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputCls}
                  {...register("email")}
                />
                {err(errors.email?.message, "email-error")}
              </div>

              {/* Preferred Centre */}
              <div>
                <label htmlFor="centre" className="mb-1.5 block text-sm font-bold text-ink">
                  Preferred Centre <span className="text-coral-deep">*</span>
                </label>
                <select
                  id="centre"
                  aria-required="true"
                  aria-invalid={!!errors.centre}
                  aria-describedby={errors.centre ? "centre-error" : undefined}
                  className={inputCls}
                  {...register("centre")}
                >
                  <option value="">Select a centre…</option>
                  {CENTRE_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {err(errors.centre?.message, "centre-error")}
              </div>

              {/* Programme of Interest */}
              <div>
                <label htmlFor="programme" className="mb-1.5 block text-sm font-bold text-ink">
                  Programme of Interest
                </label>
                <select id="programme" className={inputCls} {...register("programme")}>
                  {PROGRAMME_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred Date */}
              <div>
                <label htmlFor="preferredDate" className="mb-1.5 block text-sm font-bold text-ink">
                  Preferred Consultation Date
                </label>
                <input
                  id="preferredDate"
                  type="date"
                  min={todayISO()}
                  aria-invalid={!!errors.preferredDate}
                  aria-describedby={errors.preferredDate ? "preferredDate-error" : undefined}
                  className={inputCls}
                  {...register("preferredDate")}
                />
                {err(errors.preferredDate?.message, "preferredDate-error")}
              </div>

              {/* Honeypot (hidden from humans, not from bots) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-bold text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Anything you'd like us to know about your child?"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${inputCls} h-auto py-3`}
                  {...register("message")}
                />
                {err(errors.message?.message, "message-error")}
              </div>
              {/* Terms & privacy consent — at the bottom of the form */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="consent"
                  className="flex cursor-pointer items-start gap-3 rounded-2xl bg-cream p-4"
                >
                  <input
                    id="consent"
                    type="checkbox"
                    aria-required="true"
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? "consent-error" : undefined}
                    className="mt-0.5 h-5 w-5 shrink-0 rounded accent-coral"
                    {...register("consent")}
                  />
                  <span className="text-xs leading-relaxed text-ink-muted">
                    <strong className="text-ink">I accept the terms &amp; privacy note.</strong>{" "}
                    Flying Rainbow uses the details you share — parent &amp;
                    child names, phone, email, centre and programme
                    preferences — <strong className="text-ink">only</strong> to
                    respond to this enquiry. We never sell or share your
                    information.
                  </span>
                </label>
                {err(errors.consent?.message, "consent-error")}
              </div>
            </div>

            {/* Server error panel — honest, with fallbacks */}
            {serverState.kind === "error" && (
              <div
                role="alert"
                className="mt-5 rounded-2xl border border-coral/40 bg-coral-soft p-4 text-sm text-ink"
              >
                <p className="font-bold">We couldn't submit your enquiry.</p>
                <p className="mt-1 text-ink-muted">{serverState.message}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-coral px-4 font-bold text-ink"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Try again
                  </button>
                  <a
                    href={`tel:${CONTACTS.phonePrimaryRaw}`}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-sky px-4 font-bold text-ink"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call us
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-mint px-4 font-bold text-ink"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp us
                  </a>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-coral text-base font-bold text-ink shadow-soft transition hover:bg-coral/90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" aria-hidden="true" />
                  Request a Consultation
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
