"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Globe2, Mail, Send, Sparkles } from "lucide-react";
import { portfolioData, type ReachRegion } from "@/data/portfolio";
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

/**
 * Stylized low-poly / editorial continental silhouettes for the 1000x460 SVG
 * world map so #reach renders instantaneously with zero external map fetches.
 */
const CONTINENT_PATHS = [
  // North America
  "M120 95 L235 75 L315 110 L295 165 L245 215 L195 235 L165 190 L125 145 Z",
  // South America
  "M240 245 L310 255 L345 315 L315 395 L268 420 L250 340 Z",
  // Europe
  "M455 95 L555 82 L585 130 L545 168 L475 170 L450 135 Z",
  // Africa
  "M460 185 L555 182 L595 245 L565 355 L515 385 L475 315 L445 240 Z",
  // Asia
  "M585 88 L785 80 L875 135 L845 215 L770 250 L690 245 L620 205 L585 155 Z",
  // Maritime SE Asia & Japan accents
  "M805 258 L845 262 L855 282 L815 280 Z",
  // Australia
  "M785 310 L875 305 L900 365 L845 395 L785 365 Z",
];

export function ContactSection() {
  const { contact, site } = portfolioData;
  const [selectedRegion, setSelectedRegion] = useState<ReachRegion>(
    contact.regions[2] ?? contact.regions[0]
  );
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
    <section id="reach" className="scroll-mt-24 py-16 sm:py-24">
      <div id="contact" className="scroll-mt-24" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
            {contact.eyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {contact.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {contact.description}
          </p>
        </div>

        <span className="inline-flex items-center gap-2 self-start rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 font-mono text-xs text-muted sm:self-auto">
          <Globe2 className="h-3.5 w-3.5 text-emerald-400" />
          <span>Base: {contact.baseTimezone}</span>
        </span>
      </motion.div>

      {/* Interactive Global Reach SVG Map Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8"
      >
        <SpotlightCard className="p-5 sm:p-6">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* SVG Map Canvas */}
            <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-canvas/70 p-3 lg:col-span-8">
              <svg
                viewBox="0 0 1000 460"
                role="img"
                aria-label="Global timezone collaboration map"
                className="h-auto w-full"
              >
                <defs>
                  <pattern
                    id="map-dot-pattern"
                    width="16"
                    height="16"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle
                      cx="2"
                      cy="2"
                      r="1"
                      className="fill-foreground/10"
                    />
                  </pattern>
                </defs>

                {/* Subtle grid backdrop */}
                <rect
                  width="1000"
                  height="460"
                  fill="url(#map-dot-pattern)"
                />

                {/* Continental silhouettes */}
                <g className="fill-surface-elevated stroke-border-strong stroke-[1.25]">
                  {CONTINENT_PATHS.map((d, i) => (
                    <path key={i} d={d} strokeLinejoin="round" />
                  ))}
                </g>

                {/* Connection arcs from South Asia home hub (725, 220) */}
                {contact.regions
                  .filter((r) => r.id !== "south-asia")
                  .map((r) => {
                    const isActive = selectedRegion.id === r.id;
                    const midX = (725 + r.x) / 2;
                    const midY = Math.min(220, r.y) - 45;
                    return (
                      <path
                        key={r.id}
                        d={`M 725 220 Q ${midX} ${midY} ${r.x} ${r.y}`}
                        fill="none"
                        strokeDasharray="4 4"
                        className={
                          isActive
                            ? "stroke-accent-cyan stroke-[1.75] opacity-90"
                            : "stroke-accent/40 stroke-[1.1]"
                        }
                      />
                    );
                  })}

                {/* Interactive Regional Nodes */}
                {contact.regions.map((region) => {
                  const isActive = selectedRegion.id === region.id;
                  const isPrimary = region.status === "Primary";
                  return (
                    <g
                      key={region.id}
                      onMouseEnter={() => setSelectedRegion(region)}
                      onClick={() => setSelectedRegion(region)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={region.x}
                        cy={region.y}
                        r={isActive ? 18 : 13}
                        className={
                          isPrimary
                            ? "fill-emerald-400/20"
                            : isActive
                              ? "fill-accent-cyan/20"
                              : "fill-accent/15"
                        }
                      />
                      <circle
                        cx={region.x}
                        cy={region.y}
                        r={isActive ? 6 : 4.5}
                        className={
                          isPrimary
                            ? "fill-emerald-400 stroke-canvas stroke-2"
                            : isActive
                              ? "fill-accent-cyan stroke-canvas stroke-2"
                              : "fill-accent stroke-canvas stroke-2"
                        }
                      />
                      <text
                        x={region.x}
                        y={region.y - 16}
                        textAnchor="middle"
                        className="fill-foreground font-mono text-[11px] font-medium select-none"
                      >
                        {region.timezone}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Region Selector & Detail Panel */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-4">
              <div className="rounded-xl border border-border-strong bg-surface-elevated/70 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-accent-cyan uppercase">
                    {selectedRegion.status}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {selectedRegion.timezone}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-foreground">
                  {selectedRegion.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {selectedRegion.overlapNote}
                </p>
              </div>

              <div className="space-y-1.5">
                {contact.regions.map((region) => {
                  const isActive = selectedRegion.id === region.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => setSelectedRegion(region)}
                      className={[
                        "flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors",
                        isActive
                          ? "border-accent/50 bg-surface-elevated text-foreground"
                          : "border-border-subtle bg-surface/50 text-muted hover:border-border-strong hover:text-foreground",
                      ].join(" ")}
                    >
                      <span className="font-medium">{region.label}</span>
                      <span className="font-mono text-[11px]">
                        {region.timezone}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Scrolled Too Far + Contact Form Grid */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Left Column: Scrolled Too Far + One-Click Copy Email */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="rounded-2xl border border-border-subtle bg-surface p-6">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-accent uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              {contact.scrolledTooFarTitle}
            </span>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
              Get In Touch
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {contact.scrolledTooFarSubtitle}
            </p>
          </div>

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

        {/* Right Column: Validated Contact Form */}
        <div className="lg:col-span-7">
          <SpotlightCard className="h-full p-6 sm:p-8">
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
