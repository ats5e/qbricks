import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Hero } from "@/components/interactive/Hero";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CountUp } from "@/components/ui/CountUp";
import { InfiniumLockup } from "@/components/ui/InfiniumLockup";
import { QBricksText } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { ONE_LINE } from "@/lib/story";

export const metadata = pageMeta({
  title: "QBricks | Significantly reduce your compute costs",
  description: ONE_LINE,
  path: "/",
  absolute: true,
});

// Compute is the lead (David, 7 Dec 2026): a capped, fixed compute bill for the work moved, and a gain share.
// Every figure is as on /eos (src/components/interactive/EosEngine.tsx) and keeps its basis beside it.
const costPoints: { figure: ReactNode; title: string; text: string }[] = [
  {
    figure: (
      <>
        Up to <CountUp to={85} />%
      </>
    ),
    title: "Less compute on each job you move",
    text: "This is our estimate. A cluster pays to split work up, pass it between machines and put it back together. One machine does none of that. After the first load, only what has changed is moved.",
  },
  {
    figure: "1 machine",
    title: "In place of a cluster of many",
    text: "Your data pipelines run on one machine, sized for the work you move. The machine in our own pipeline test costs about $31 a day at cloud list price.",
  },
  {
    figure: "Fixed",
    title: "One line in your budget",
    text: "The compute bill for the work you move does not change with how often that work runs. It takes the place of costs that rise each time you add work.",
  },
];

// Real pixel sizes, so each logo reserves its own space before it loads.
const logos = [
  { name: "Microsoft Fabric", src: "/assets/partners/Fabric-dark.png", w: 546, h: 137, cls: "h-7" },
  { name: "Snowflake", src: "/assets/partners/Snowflake.png", w: 912, h: 212, cls: "h-7" },
  { name: "Cloudera", src: "/assets/partners/Cloudera_logo.webp", w: 5132, h: 626, cls: "h-4 sm:h-[18px]" },
  { name: "Oracle", src: "/assets/partners/Oracle.png", w: 3554, h: 734, cls: "h-5" },
  { name: "Alteryx", src: "/assets/partners/Alteryx.png", w: 449, h: 137, cls: "h-7" },
  { name: "Quantexa", src: "/assets/partners/Quantexa-dark.png", w: 527, h: 87, cls: "h-5" },
];

// Aims as on /solutions (src/components/interactive/UseCases.tsx); labels spelt out for a first-time reader.
const useCases = [
  { id: "pkyc", label: "Perpetual KYC and the EU AML Regulation", aim: "Reviews triggered by risk, not the calendar, on current, traceable data." },
  { id: "aml", label: "Anti-money laundering (AML)", aim: "Fewer false positives, defensible investigations and lower cost." },
  { id: "kyc", label: "Know your customer (KYC)", aim: "Faster onboarding, a reliable single view and a clean audit trail." },
  { id: "fraud", label: "Fraud and financial crime", aim: "Stronger detection, fewer false positives and a clear audit trail." },
  { id: "mdm", label: "Master data", aim: "Customer intelligence and cross-sell built on a single view you can trust." },
  { id: "credit-risk", label: "Credit risk", aim: "Defensible risk models and reporting, with the audit trail built in." },
];

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      <Hero />

      {/* The cost: the lead message, with its figures at scale */}
      <section id="cost" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
            <div>
              <p className="eyebrow mb-3">The cost</p>
              <h2 className="h-section">A compute bill you can forecast.</h2>
              <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
                On a cluster, the bill rises each time you add work. <QBricksText /> moves that work to one machine.
              </p>
            </div>
            <Reveal className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
              <Image
                src="/assets/brand/eos-bar.webp"
                alt="Many small red glass cubes gathering into one large block"
                fill
                sizes="(min-width: 1280px) 640px, (min-width: 1024px) 52vw, 100vw"
                className="object-cover object-[70%_50%] sm:object-center"
              />
            </Reveal>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-16 lg:gap-12">
            {costPoints.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <article className="border-t border-black/10 pt-7">
                  <p className="font-display text-[clamp(3rem,6.4vw,5.5rem)] font-light leading-none tracking-[-0.04em] text-q-brand-ember">{point.figure}</p>
                  <h3 className="mt-5 font-display text-xl font-medium leading-snug tracking-tight text-q-ink md:max-xl:min-h-[3.5rem]">{point.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-q-gray-700">{point.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* The commercial model: two separate things */}
          <Reveal className="mt-16 lg:mt-24">
            <h3 className="h-sub">What you pay: two separate things.</h3>
            <div className="mt-8 grid border-y border-black/10 md:grid-cols-2 lg:mt-10">
              <div className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-4 border-b border-black/10 py-7 md:border-b-0 md:border-r md:py-9 md:pr-10 lg:grid-cols-[6.5rem_minmax(0,1fr)]">
                <p className="font-display text-[3.25rem] font-light leading-none tracking-tight text-q-brand-ember md:text-[4rem]" aria-hidden="true">
                  01
                </p>
                <div>
                  <h4 className="font-display text-2xl font-medium tracking-tight text-q-ink">
                    <span className="sr-only">1. </span>The compute bill
                  </h4>
                  <p className="mt-2 leading-relaxed text-q-gray-700">
                    This is the cost of the one machine. It is sized once for the work you move and you commit to it. That is why this bill is capped and fixed.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-4 py-7 md:py-9 md:pl-10 lg:grid-cols-[6.5rem_minmax(0,1fr)]">
                <p className="font-display text-[3.25rem] font-light leading-none tracking-tight text-q-brand-ember md:text-[4rem]" aria-hidden="true">
                  02
                </p>
                <div>
                  <h4 className="font-display text-2xl font-medium tracking-tight text-q-ink">
                    <span className="sr-only">2. </span>Our fee
                  </h4>
                  <p className="mt-2 leading-relaxed text-q-gray-700">
                    Our fee is a gain share: a share of what you save. We are paid from what you save. The savings figures on this site are before that share.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-q-gray-500">
              These figures are our own estimates and tests, and a cloud list price. They are not independently audited and they are not client results.
            </p>
            <p className="flex shrink-0 flex-col gap-3 whitespace-nowrap sm:flex-row sm:gap-8">
              <Link href="/eos#benchmarks" className={textLink}>
                See the test results <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/resources/cost-calculator" className={textLink}>
                Model it on your own numbers <ArrowRight className="h-4 w-4" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* How it works: the four steps */}
      <section id="how-it-works" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">How it works</p>
              <h2 className="h-section">From your core systems to data ready for AI, in four steps.</h2>
            </div>
            <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">
              <QBricksText /> takes the data in your core systems, checks it and delivers it ready for AI. Our aim is data ready in hours, not months. Every decision is recorded, so Risk, Compliance and Internal Audit can see what happened.
            </p>
          </div>
          <div className="mt-12 lg:mt-16">
            <HowItWorks />
          </div>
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
                The one machine runs inside your own environment, alongside the data platform you already have. Your data does not leave it. You choose which work to move. Everything else stays where it is.
              </p>
              <p className="mt-6">
                <Link href="/integrations" className={textLink}>
                  See how it fits your platform <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
          </div>

          <Reveal className="mt-12 border-t border-black/10 pt-8 lg:mt-16 lg:pt-10">
            <p className="text-sm text-q-gray-500">
              Platforms and tools <QBricksText /> works with.
            </p>
            <ul className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:grid-cols-3 lg:mt-10 lg:flex lg:justify-between lg:gap-x-10">
              {logos.map((logo) => (
                <li key={logo.name} className="flex h-10 min-w-0 items-center">
                  <Image src={logo.src} alt={logo.name} width={logo.w} height={logo.h} sizes="160px" className={`w-auto max-w-full object-contain ${logo.cls}`} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Where a bank can start */}
      <section id="use-cases" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Use cases</p>
              <h2 className="h-section">Where a bank can start.</h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-lg leading-relaxed text-q-gray-700">
                Six areas where data has to be current, checked and traceable. Each one gives the aim, not a client result.
              </p>
              <p className="mt-6">
                <Link href="/solutions" className={textLink}>
                  See the use cases <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
          </div>

          <Reveal className="mt-12 lg:mt-16">
            <ul className="divide-y divide-black/10 border-y border-black/10">
              {useCases.map((uc, index) => (
                <li key={uc.id}>
                  <Link
                    href={`/solutions#${uc.id}`}
                    className="group grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-x-4 py-6 md:grid-cols-[4rem_minmax(0,1fr)_auto] md:py-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-12"
                  >
                    <span className="contents lg:flex lg:items-baseline lg:gap-x-6">
                      <span className="col-start-1 row-start-1 self-start font-display text-2xl font-light leading-8 tracking-tight text-q-brand-ember md:text-[2rem] md:leading-9 lg:w-16 lg:shrink-0 lg:self-auto" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="col-start-2 row-start-1 font-display text-xl font-medium leading-8 tracking-tight text-q-ink transition-colors group-hover:text-q-brand-deep md:text-2xl md:leading-9 lg:text-[1.75rem]">
                        {uc.label}
                      </span>
                    </span>
                    <span className="contents lg:flex lg:items-center lg:justify-between lg:gap-x-8">
                      <span className="col-start-2 row-start-2 mt-1 text-[15px] leading-relaxed text-q-gray-600 md:text-base lg:mt-0 lg:max-w-md">{uc.aim}</span>
                      <span
                        className="col-start-3 row-span-2 row-start-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/10 text-q-ink transition-colors group-hover:border-q-brand group-hover:bg-q-brand group-hover:text-white"
                        aria-hidden="true"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Who is behind it */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
            <InfiniumLockup className="w-fit shrink-0 text-[30px] lg:text-[40px]" />
            <div>
              <p className="max-w-2xl text-lg leading-relaxed text-q-gray-700">
                <QBricksText /> is developed and owned by Infinium Consulting B.V., based in Amsterdam. Infinium delivers data, AI and transformation programmes, and built <QBricksText /> for that work.
              </p>
              <p className="mt-6">
                <Link href="/about" className={textLink}>
                  About us <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
