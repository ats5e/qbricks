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

const cardTitle = "h-card mt-7 lg:text-2xl";
const cardText = "mt-3 max-w-[26rem] leading-relaxed text-q-gray-700";
const cardIcon = "h-8 w-8 text-q-brand-ember";

// The glass band at the foot of the hero, at the same height as every other page hero.
const HERO_BAND = "clamp(170px, 20vw, 320px)";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="page-hero relative overflow-hidden" style={{ paddingBottom: `calc(${HERO_BAND} + 2rem)` }}>
        <div className="pointer-events-none absolute inset-x-0 bottom-0" style={{ height: HERO_BAND }} aria-hidden="true">
          <Image src="/assets/brand/hero-about.webp" alt="" fill priority className="object-cover" style={{ objectPosition: "50% 85%" }} sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <div className="mb-8 flex items-center justify-center gap-5 sm:mb-10" aria-label="QBricks and Infinium">
            <Logo height={30} />
            <span className="h-7 w-px bg-black/15" aria-hidden="true" />
            <InfiniumLockup className="text-[26px]" />
          </div>
          <h1 className="h-display mx-auto max-w-5xl text-balance">The platform behind trustworthy AI.</h1>
        </div>
      </section>

      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3 lg:gap-x-10">
            <li>
              <Reveal className="rule-top h-full pt-8">
                <Building2 className={cardIcon} strokeWidth={1.5} aria-hidden="true" />
                <h2 className={cardTitle}>Our mission</h2>
                <p className={cardText}>To fix the layer the market skips: the governed data management foundation that makes AI, analytics and regulatory reporting trustworthy.</p>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.06} className="rule-top h-full pt-8">
                <ShieldCheck className={cardIcon} strokeWidth={1.5} aria-hidden="true" />
                <h2 className={cardTitle}>Built for regulated data</h2>
                <p className={cardText}><QBricksText /> is an AI-enabled data management platform built for secure, governed enterprise data and auditable delivery.</p>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.12} className="rule-top h-full pt-8">
                <Globe2 className={cardIcon} strokeWidth={1.5} aria-hidden="true" />
                <h2 className={cardTitle}>Built for every organisation</h2>
                <p className={cardText}>Designed for the realities of data-driven organisations: AI ambition, governance and trust in every data decision.</p>
              </Reveal>
            </li>
          </ul>
        </div>
      </section>

      <section className="section-y band-panel">
        <div className="container-x">
          <Reveal>
            <div className="grid-12 gap-y-10 lg:items-center">
              <div className="lg:col-span-5">
                <span className="mark mb-8" aria-hidden="true" />
                <InfiniumLockup className="text-[34px] lg:text-[44px]" />
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="eyebrow mb-4">Part of Infinium</p>
                <p className="lede max-w-xl">
                  <QBricksText /> is developed and owned by Infinium Consulting B.V., based in Amsterdam. Infinium delivers the data, AI and transformation programmes that <QBricksText /> was built to accelerate.
                </p>
                <p className="mt-6">
                  <a href="https://infinium-technology.com/" target="_blank" rel="noopener noreferrer" className={textLink}>
                    Visit Infinium <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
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
