import { ArrowRight, Building2, Globe2, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { textLink } from "@/components/sections/Blocks";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { InfiniumLockup } from "@/components/ui/InfiniumLockup";
import { Logo } from "@/components/ui/Logo";
import { QBricksText } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About",
  description:
    "QBricks is developed and owned by Infinium Consulting B.V., part of Infinium.",
  path: "/about",
});

const cardTitle = "mt-6 font-display text-[1.375rem] font-medium leading-snug tracking-tight text-q-ink lg:text-2xl";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden border-b border-black/5 page-hero pb-[max(22vw,172px)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src="/assets/brand/hero-about.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <div className="mb-8 flex items-center justify-center gap-5 sm:mb-10" aria-label="QBricks and Infinium">
            <Logo height={30} />
            <span className="h-7 w-px bg-black/15" aria-hidden="true" />
            <InfiniumLockup className="text-[26px]" />
          </div>
          <h1 className="h-display mx-auto max-w-5xl">The platform behind trustworthy AI.</h1>
        </div>
      </section>

      <section className="section-y-sm bg-white">
        <div className="container-x">
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            <li>
              <Reveal className="tile h-full px-6 py-7 sm:px-8 sm:py-9">
                <Building2 className="h-8 w-8 text-q-brand-ember" strokeWidth={1.5} aria-hidden="true" />
                <h2 className={cardTitle}>Our mission</h2>
                <p className="mt-3 leading-relaxed text-q-gray-700">To fix the layer the market skips: the governed data management foundation that makes AI, analytics and regulatory reporting trustworthy.</p>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.06} className="tile h-full px-6 py-7 sm:px-8 sm:py-9">
                <ShieldCheck className="h-8 w-8 text-q-brand-ember" strokeWidth={1.5} aria-hidden="true" />
                <h2 className={cardTitle}>Built for regulated data</h2>
                <p className="mt-3 leading-relaxed text-q-gray-700"><QBricksText /> is an AI-enabled data management platform built for secure, governed enterprise data and auditable delivery.</p>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.12} className="tile h-full px-6 py-7 sm:px-8 sm:py-9">
                <Globe2 className="h-8 w-8 text-q-brand-ember" strokeWidth={1.5} aria-hidden="true" />
                <h2 className={cardTitle}>Built for every organisation</h2>
                <p className="mt-3 leading-relaxed text-q-gray-700">Designed for the realities of data-driven organisations: AI ambition, governance and trust in every data decision.</p>
              </Reveal>
            </li>
          </ul>
        </div>
      </section>

      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <Reveal>
            <div className="tile grid gap-8 px-6 py-8 sm:px-9 sm:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:px-14 lg:py-16">
              <div>
                <div className="w-fit rounded-[1.25rem] bg-white px-6 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_24px_-12px_rgba(0,0,0,0.12)] lg:px-7 lg:py-6">
                  <InfiniumLockup className="text-[30px] lg:text-[36px]" />
                </div>
              </div>
              <div>
                <p className="eyebrow mb-3">Part of Infinium</p>
                <p className="max-w-xl text-lg leading-relaxed text-q-gray-700">
                  <QBricksText /> is developed and owned by Infinium Consulting B.V., based in Amsterdam. Infinium delivers the data, AI and transformation programmes that <QBricksText /> was built to accelerate.
                </p>
                <p className="mt-6">
                  <a href="https://infinium-technology.com/" target="_blank" rel="noopener noreferrer" className={textLink}>
                    Visit Infinium <ArrowRight className="h-4 w-4" />
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ClosingCta
        heading="See QBricks on your own data."
        line="Tell us your platform and priority use case, AML, KYC, fraud, MDM or risk, and we will tailor the demo."
        primary={{ label: "Contact Us", href: "/contact" }}
      />
    </main>
  );
}
