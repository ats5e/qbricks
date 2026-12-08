"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { AlertCircle, ArrowRight, CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { QBricksText } from "@/components/ui/QBricksText";
import { CTA, SECONDARY_CTA } from "@/lib/story";

// Hosted form-backend endpoint (Formspree). The endpoint is a public URL (it
// lives in the plain-HTML form action), so it's safe to keep here. An env var
// can override it, but only if it's a valid absolute URL; anything malformed
// (empty string, a bare form id, whitespace) falls back to the known-good URL
// so a misconfigured env var can never break the form in production.
const DEFAULT_ENDPOINT = "https://formspree.io/f/xykrzyrr";
const ENV_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim();
const FORM_ENDPOINT =
  ENV_ENDPOINT && /^https?:\/\//.test(ENV_ENDPOINT) ? ENV_ENDPOINT : DEFAULT_ENDPOINT;

type Status = "idle" | "submitting" | "success" | "error";

// No response time is promised here: none is given in the sources.
const nextSteps = [
  "We reply by email to arrange a first call.",
  "On the call we agree one real data job to test.",
  "We run it and show you the compute bill before and after.",
];

// Field boundary at 45% black on white (3.4:1), with a solid red border and ring on focus.
const field =
  "rounded-xl border border-black/45 bg-white px-4 py-3 text-q-ink transition-colors focus:border-q-brand-deep focus:outline-none focus:ring-2 focus:ring-q-brand-deep/40";
const label = "text-sm font-semibold text-q-ink";
const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    // Honeypot: real users leave this empty; bots tend to fill every field.
    company_website: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const confirmation = useRef<HTMLDivElement>(null);

  // The confirmation replaces the form, so focus moves to it and screen readers announce it.
  useEffect(() => {
    if (status === "success") confirmation.current?.focus();
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.company_website) return; // honeypot tripped: silently drop

    if (!FORM_ENDPOINT) {
      // Fallback so the button still works if the endpoint isn't configured yet.
      const subject = encodeURIComponent(`Demo request from ${formData.name} (${formData.company})`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:sales@infinium.consulting?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: formData.message,
          _subject: `Demo request from ${formData.name} (${formData.company})`,
        }),
      });
      if (res.ok) {
        setStatus("success");
        track("contact_submit", { result: "success" });
        setFormData({ name: "", email: "", company: "", message: "", company_website: "" });
      } else {
        setStatus("error");
        track("contact_submit", { result: "error" });
      }
    } catch {
      setStatus("error");
      track("contact_submit", { result: "error" });
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-white pb-20 selection:bg-q-brand/30 selection:text-q-ink lg:pb-32">
      <div className="container-x page-hero relative z-10">
        <div className="mb-12 text-center md:mb-20">
          <p className="eyebrow mb-5">Contact</p>
          <h1 className="h-display">{CTA.label}.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:text-xl">
            Give us one data job you already run. We run it on <QBricksText /> and show you the compute bill before and after. You do not need to prepare anything. A rough description of the job is enough.
          </p>
        </div>

        {/* The form comes first in the source, so it is first on phones and the wider column on desktop. */}
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          {status === "success" ? (
            <div
              ref={confirmation}
              role="status"
              tabIndex={-1}
              className="tile self-start px-6 py-8 sm:px-9 sm:py-10 lg:px-10 focus:outline-none"
            >
              <CheckCircle2 className="h-10 w-10 text-q-brand-deep" strokeWidth={1.25} aria-hidden="true" />
              <h2 className="mt-5 font-display text-[1.75rem] font-medium leading-tight tracking-tight text-q-ink">Thank you. Your request is with us.</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-q-gray-700">
                We will reply by email to arrange a first call. You need to prepare nothing. If you have a data job in mind, a rough description is enough.
              </p>
              <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
                <Link href={SECONDARY_CTA.href} className="btn-secondary">
                  {SECONDARY_CTA.label}
                </Link>
                <Link href="/resources/cost-calculator" className={textLink}>
                  Model it on your own numbers <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="tile self-start px-6 py-8 sm:px-9 sm:py-10 lg:px-10">
              <h2 className="font-display text-[1.75rem] font-medium leading-tight tracking-tight text-q-ink">Start with your details.</h2>
              <p className="mb-8 mt-2 text-q-gray-600">Name, company and work email are required.</p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className={label}>Full name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={field}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="company" className={label}>Company</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      autoComplete="organization"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={field}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className={label}>Work email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={field}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className={label}>
                    Which data job should we run? <span className="font-normal text-q-gray-600">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    aria-describedby="message-help"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`resize-none ${field}`}
                  />
                  <p id="message-help" className="text-sm leading-relaxed text-q-gray-600">
                    For example, a nightly load or a reconciliation. A rough description is enough. Not sure yet? Leave this blank and we will choose one together on the call.
                  </p>
                </div>

                {/* Honeypot: hidden from users, catches bots */}
                <div className="absolute left-[-9999px]" aria-hidden="true">
                  <label htmlFor="company_website">Company website</label>
                  <input
                    type="text"
                    id="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.company_website}
                    onChange={(e) => setFormData({ ...formData, company_website: e.target.value })}
                  />
                </div>

                <p className="text-xs leading-relaxed text-q-gray-600">
                  We use these details only to reply to your enquiry and follow up on it. The form is delivered through Formspree. See our{" "}
                  <Link href="/privacy" className="font-semibold text-q-gray-700 underline underline-offset-2 hover:text-q-ink">
                    privacy notice
                  </Link>
                  .
                </p>

                {status === "error" && (
                  <p role="alert" className="flex items-start gap-3 rounded-xl border border-q-brand-deep bg-white px-4 py-3 text-sm font-semibold leading-relaxed text-q-brand-dark">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>
                      Your request was not sent. Please try again, or email{" "}
                      <a href="mailto:sales@infinium.consulting" className="underline underline-offset-2">
                        sales@infinium.consulting
                      </a>
                      .
                    </span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-primary group sm:self-start disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending…" : CTA.label}
                  <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </form>
            </div>
          )}

          <div className="flex flex-col gap-12 lg:gap-14 lg:pt-2">
            <div>
              <h2 className="font-display text-[1.75rem] font-medium leading-tight tracking-tight text-q-ink">What happens next.</h2>
              <ol className="mt-6 border-t border-black/10">
                {nextSteps.map((step, i) => (
                  <li key={step} className="grid grid-cols-[4.25rem_minmax(0,1fr)] items-center gap-x-4 border-b border-black/10 py-6 lg:grid-cols-[5.5rem_minmax(0,1fr)] lg:py-7">
                    <span className="font-display text-[3.25rem] font-light leading-none tracking-tight text-q-brand-ember" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg leading-relaxed text-q-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="font-display text-[1.75rem] font-medium leading-tight tracking-tight text-q-ink">Or reach us directly.</h2>

              <div className="mt-6 border-t border-black/10">
                <div className="grid grid-cols-[3.75rem_minmax(0,1fr)] items-center gap-x-4 border-b border-black/10 py-5">
                  <Mail className="h-5 w-5 text-q-brand-deep" aria-hidden="true" />
                  <a href="mailto:sales@infinium.consulting" className="w-fit font-display text-xl font-medium tracking-tight text-q-ink underline-offset-4 hover:underline">
                    sales@infinium.consulting
                  </a>
                </div>

                <div className="grid grid-cols-[3.75rem_minmax(0,1fr)] gap-x-4 border-b border-black/10 py-5">
                  <MapPin className="mt-1 h-5 w-5 text-q-brand-deep" aria-hidden="true" />
                  <div className="leading-relaxed text-q-gray-700">
                    <h3 className="mb-1 font-display text-xl font-medium tracking-tight text-q-ink">Amsterdam office</h3>
                    <p>
                      <a href="https://infinium-technology.com/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-q-ink">Infinium Consulting B.V.</a>
                    </p>
                    <p>Edge Olympic, Fred. Roeskestraat 115</p>
                    <p>Amsterdam, The Netherlands</p>
                  </div>
                </div>

                <div className="grid grid-cols-[3.75rem_minmax(0,1fr)] gap-x-4 border-b border-black/10 py-5">
                  <MapPin className="mt-1 h-5 w-5 text-q-brand-deep" aria-hidden="true" />
                  <div className="leading-relaxed text-q-gray-700">
                    <h3 className="mb-1 font-display text-xl font-medium tracking-tight text-q-ink">Dubai office</h3>
                    <p>Level 02, Innovation One</p>
                    <p>Dubai International Financial Centre, UAE</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
