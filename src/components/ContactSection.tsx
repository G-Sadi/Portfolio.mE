"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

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
      // Fallback for non-secure clipboard contexts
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
        // Graceful local/demo confirmation when NEXT_PUBLIC_FORMSPREE_URL is not configured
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
    <section id="contact" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Left Column: Direct Copy Email */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
                {contact.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {contact.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {contact.description}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-border-subtle bg-surface p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-mono text-xs text-muted">
                    <Mail className="h-3.5 w-3.5 text-accent" />
                    Direct Email
                  </span>
                  <span className="font-mono text-[11px] text-emerald-400">
                    {contact.responseSla}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-sm font-medium text-foreground break-all">
                    {site.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated px-3.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-muted"
                    >
                      Name
                    </label>
                    <input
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
                      className="mt-2 w-full rounded-xl border border-border-subtle bg-surface-elevated/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-mono text-[11px] text-rose-400">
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
                      className="mt-2 w-full rounded-xl border border-border-subtle bg-surface-elevated/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-mono text-[11px] text-rose-400">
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
                    className="mt-2 w-full resize-y rounded-xl border border-border-subtle bg-surface-elevated/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 font-mono text-[11px] text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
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
            </SpotlightCard>
          </div>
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
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full border border-border-strong bg-surface px-4 py-2.5 shadow-xl backdrop-blur-xl"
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
