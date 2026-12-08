"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail, MoveRight, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader, StripedBand } from "./SectionDivider";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { contact, site } = portfolioData;
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">(
    "idle"
  );
  const [statusNote, setStatusNote] = useState<string>("");

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = site.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  const focusContactForm = () => {
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => nameInputRef.current?.focus(), 300);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message =
        "Please include a short message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setStatusNote("");

    /**
     * =========================================================================
     * CONTACT FORM DELIVERY INTEGRATION
     * -------------------------------------------------------------------------
     * Option A (Formspree - zero backend):
     *   1. Create a form at https://formspree.io and copy your endpoint URL.
     *   2. Set NEXT_PUBLIC_FORMSPREE_URL=https://formspree.io/f/yourFormId in .env.local
     *      and in your Vercel Project Environment Variables.
     *
     * Option B (Resend via Next.js Route Handler):
     *   1. Install `resend` (`npm install resend`) and add `RESEND_API_KEY`.
     *   2. Create `src/app/api/contact/route.ts` and POST `{ name, email, message }`
     *      to `/api/contact` instead of the Formspree endpoint below.
     * =========================================================================
     */
    const formspreeUrl = process.env.NEXT_PUBLIC_FORMSPREE_URL;

    try {
      if (formspreeUrl) {
        const response = await fetch(formspreeUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        });

        if (!response.ok) {
          throw new Error("Form submission failed");
        }
        setStatusNote("Message delivered. I'll get back to you shortly.");
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 450));
        setStatusNote(
          "Validated locally (demo mode). Connect NEXT_PUBLIC_FORMSPREE_URL or Resend in ContactSection.tsx to enable live delivery."
        );
      }

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setStatusNote(
        `Could not send automatically. Please email me directly at ${site.email}.`
      );
    }
  };

  return (
    <section id="reach" className="scroll-mt-16">
      <div id="contact" className="scroll-mt-16" />
      <StripedBand />
      <SectionHeader id="reach" title={contact.reachTitle} />

      <div className="space-y-6 px-5 py-8">
        {/* Scrolled Too Far CTA block matching avesh.tech */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-center gap-4 rounded-xl border border-border-subtle bg-surface px-6 py-10 text-center"
        >
          <p className="font-mono text-xs tracking-wider text-muted uppercase">
            {contact.scrolledTooFarTitle}
          </p>
          <p className="max-w-md text-base text-foreground sm:text-lg">
            {contact.scrolledTooFarSubtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={focusContactForm}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
            >
              <span>Get In Touch</span>
              <MoveRight className="size-4" />
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-border-strong bg-surface-elevated px-3.5 font-mono text-xs text-foreground transition-colors hover:border-accent-cyan/60"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Direct Email + Validated Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-6"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-foreground">
              <Mail className="size-3.5 text-accent-cyan" />
              <span>{site.email}</span>
            </span>
            <span className="font-mono text-[11px] text-emerald-500 dark:text-emerald-400">
              {contact.responseSla}
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-muted"
                >
                  Name
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Jane Doe"
                  className="mt-1.5 w-full rounded-lg border border-border-subtle bg-surface-elevated/70 px-3 py-2 text-sm text-foreground placeholder:text-muted/60 focus:border-accent-cyan focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 font-mono text-[11px] text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs text-muted"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="jane@company.com"
                  className="mt-1.5 w-full rounded-lg border border-border-subtle bg-surface-elevated/70 px-3 py-2 text-sm text-foreground placeholder:text-muted/60 focus:border-accent-cyan focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 font-mono text-[11px] text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs text-muted"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
                placeholder="Tell me about the role, project, or engineering problem..."
                className="mt-1.5 w-full resize-y rounded-lg border border-border-subtle bg-surface-elevated/70 px-3 py-2 text-sm text-foreground placeholder:text-muted/60 focus:border-accent-cyan focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 font-mono text-[11px] text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-canvas transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                <Send className="size-3.5" />
                <span>
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </span>
              </button>

              {statusNote && (
                <p
                  role="status"
                  className={[
                    "font-mono text-xs",
                    status === "error"
                      ? "text-rose-400"
                      : "text-emerald-400",
                  ].join(" ")}
                >
                  {statusNote}
                </p>
              )}
            </div>
          </form>
        </motion.div>
      </div>

      {/* Animated Copy Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="fixed right-5 bottom-20 z-50 flex items-center gap-2.5 rounded-full border border-border-strong bg-surface px-4 py-2.5 shadow-xl backdrop-blur-xl"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="h-3 w-3" />
            </span>
            <span className="font-mono text-xs text-foreground">
              Copied {site.email}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
