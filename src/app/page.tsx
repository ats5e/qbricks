import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/interactive/Hero";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { InfiniumLockup } from "@/components/ui/InfiniumLockup";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { ONE_LINE } from "@/lib/story";

export const metadata = pageMeta({
  title: "QBricks | Significantly reduce your compute costs",
  description: ONE_LINE,
  path: "/",
  absolute: true,
});

// Compute is the lead (David, 7 Dec 2026): capped, fixed compute with a gain share.
// Every figure is as on /eos (src/components/interactive/EosEngine.tsx) and keeps its basis beside it.
const costPoints = [
  {
    title: "Far less compute",
    text: "We estimate up to 85% less compute on each job you move to QBricks. That is our estimate, and yours to test on your own data.",
  },
  {
    title: "Capped and fixed",
    text: "The work runs on one machine in place of a cluster of many, at about $31 a day in compute. The compute bill for that work becomes one committed line item, not a bill that grows with every run.",
  },
  {
    title: "A gain share",
    text: "The compute cost is the part that is capped and fixed. Our own fee is separate: a gain share, which is a share of what you save. The figures on this site are compute only, before that share.",
    link: { label: "Open the calculator", href: "/resources/cost-calculator" },
  },
];

const logos = [
  { name: "Microsoft Fabric", src: "/assets/partners/Fabric-dark.png", cls: "h-8 max-w-[9.5rem]" },
  { name: "Snowflake", src: "/assets/partners/Snowflake.png", cls: "h-7 max-w-[8rem]" },
  { name: "Cloudera", src: "/assets/partners/Cloudera_logo.webp", cls: "h-5 max-w-[8rem]" },
  { name: "Oracle", src: "/assets/partners/Oracle.png", cls: "h-6 max-w-[8rem]" },
  { name: "Alteryx", src: "/assets/partners/Alteryx.png", cls: "h-7 max-w-[7.5rem]" },
  { name: "Quantexa", src: "/assets/partners/Quantexa-dark.png", cls: "h-6 max-w-[8rem]" },
];

// Labels and aims as on /solutions (src/components/interactive/UseCases.tsx).
const useCases = [
  { id: "pkyc", label: "Perpetual KYC and AMLR", aim: "Reviews triggered by risk, not the calendar, on current, traceable data." },
  { id: "aml", label: "AML", aim: "Fewer false positives, defensible investigations and lower cost." },
  { id: "kyc", label: "KYC", aim: "Faster onboarding, a reliable single view and a clean audit trail." },
  { id: "fraud", label: "Fraud and financial crime", aim: "Stronger detection, fewer false positives and a clear audit trail." },
  { id: "mdm", label: "Master data", aim: "Customer intelligence and cross-sell built on a single view you can trust." },
  { id: "credit-risk", label: "Credit risk", aim: "Defensible risk models and reporting, with the audit trail built in." },
];

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      <Hero />

      {/* The cost: the lead message, in three plain points */}
      <section id="cost" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <p className="eyebrow mb-3">The cost</p>
          <h2 className="h-section max-w-3xl">A compute bill you can forecast.</h2>
          <Reveal className="relative mt-10 aspect-[21/9] max-h-[440px] w-full overflow-hidden rounded-3xl border border-black/[0.06] bg-white">
            <Image
              src="/assets/brand/eos-bar.webp"
              alt="Many small red glass cubes gathering into one large block"
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover object-center"
            />
          </Reveal>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {costPoints.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08} className="flex">
              <article className="premium-card flex w-full flex-col p-7 md:p-8">
                <h3 className="text-[1.35rem] font-black leading-snug tracking-tight text-q-ink">{point.title}</h3>
                <p className="mt-4 leading-relaxed text-q-gray-700">{brand(point.text)}</p>
                {point.link && (
                  <p className="mt-auto pt-6">
                    <Link href={point.link.href} className={textLink}>
                      {point.link.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </p>
                )}
              </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-q-gray-600">
              These figures come from our own estimates and tests. They are not independently audited, so test them on your own data.
            </p>
            <Link href="/eos" className={`${textLink} shrink-0`}>
              See the test results <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works: what actually happens */}
      <section id="how-it-works" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">How it works</p>
              <h2 className="h-section">From your core systems to your AI teams, in four steps.</h2>
            </div>
            <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">
              <QBricksText /> takes the data in your core systems, checks it, and delivers it ready to use. Every record is checked and every decision is recorded, so Risk, Compliance and Internal Audit can see what happened to it.
            </p>
          </div>
          <Reveal className="mt-12">
            <HowItWorks />
          </Reveal>
          <p className="mt-8">
            <Link href="/product" className={textLink}>
              See each step in detail <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* Nothing to rip out */}
      <section id="works-with" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Works with what you run</p>
              <h2 className="h-section">Nothing to rip out.</h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-lg leading-relaxed text-q-gray-700">
                <QBricksText /> runs alongside the data platform you already have, inside your own environment. Your data does not leave it. You choose which work to move, and everything else stays where it is.
              </p>
              <p className="mt-6">
                <Link href="/integrations" className={textLink}>
                  See how it fits your platform <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
          </div>

          <Reveal className="relative mt-12 aspect-[21/7] min-h-[150px] w-full overflow-hidden">
            <Image
              src="/assets/brand/hero-integrations.webp"
              alt="A row of red glass bricks joining a clear glass wall to a red one"
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover object-bottom"
            />
          </Reveal>

          <p className="mt-10 text-center text-sm text-q-gray-600">
            Platforms and tools <QBricksText /> works with.
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 lg:flex-nowrap lg:justify-between lg:gap-x-6">
            {logos.map((logo) => (
              <li key={logo.name} className="flex h-10 min-w-0 items-center opacity-80 grayscale lg:shrink">
                <Image src={logo.src} alt={logo.name} width={220} height={56} className={`w-auto max-w-full object-contain ${logo.cls}`} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What banks can use it for */}
      <section id="use-cases" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Use cases</p>
              <h2 className="h-section">What banks can use it for.</h2>
              <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
                The same four steps, pointed at the work a bank has to get right. The aim in each case is listed here.
              </p>
              <p className="mt-6">
                <Link href="/solutions" className={textLink}>
                  See the use cases <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
            <Reveal>
            <ul className="divide-y divide-black/10 border-y border-black/10 lg:mt-1">
              {useCases.map((uc) => (
                <li key={uc.id}>
                  <Link
                    href={`/solutions#${uc.id}`}
                    className="group grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[13rem_minmax(0,1fr)_auto] sm:items-baseline"
                  >
                    <span className="font-black leading-tight tracking-tight text-q-ink transition-colors group-hover:text-q-brand-deep">{uc.label}</span>
                    <span className="text-[15px] leading-relaxed text-q-gray-600">{uc.aim}</span>
                    <ArrowRight className="hidden h-4 w-4 self-center text-q-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-q-brand-deep sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Who is behind it */}
      <section className="border-t border-black/5 bg-white py-12 lg:py-14">
        <div className="container-x">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between md:gap-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-10">
              <InfiniumLockup className="shrink-0 text-[24px]" />
              <p className="max-w-2xl leading-relaxed text-q-gray-700">
                <QBricksText /> is developed and owned by Infinium Consulting B.V., based in Amsterdam. Infinium delivers the data, AI and transformation programmes that <QBricksText /> was built to accelerate.
              </p>
            </div>
            <Link href="/about" className={`${textLink} shrink-0`}>
              About us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
