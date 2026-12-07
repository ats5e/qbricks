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
                <article className="border-t-2 border-q-brand pt-6">
                  <p className="text-[clamp(2.25rem,5vw,4rem)] font-black leading-none tracking-tight text-q-brand-ember">{point.figure}</p>
                  <h3 className="mt-4 text-xl font-black leading-snug tracking-tight text-q-ink md:max-xl:min-h-[3.5rem]">{point.title}</h3>
                  <p className="mt-3 leading-relaxed text-q-gray-700">{point.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* The commercial model: two separate things */}
          <Reveal className="mt-12 lg:mt-16">
            <div className="rounded-3xl border border-black/10 bg-white p-6 md:p-8 lg:p-10">
              <h3 className="h-sub">What you pay: two separate things.</h3>
              <dl className="mt-8 grid gap-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-black/10">
                <div className="md:pr-10">
                  <dt className="text-lg font-black tracking-tight text-q-ink">1. The compute bill</dt>
                  <dd className="mt-2 leading-relaxed text-q-gray-700">
                    This is the cost of the one machine. It is sized once for the work you move and you commit to it. That is why this bill is capped and fixed.
                  </dd>
                </div>
                <div className="md:pl-10">
                  <dt className="text-lg font-black tracking-tight text-q-ink">2. Our fee</dt>
                  <dd className="mt-2 leading-relaxed text-q-gray-700">
                    Our fee is a gain share: a share of what you save. We are paid from what you save. The savings figures on this site are before that share.
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-q-gray-600">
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
          <div className="mt-10 lg:mt-12">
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

          <Reveal className="mt-10 lg:mt-12">
            <div className="rounded-3xl border border-black/[0.08] bg-white px-6 py-7 sm:px-8">
              <p className="text-center text-sm text-q-gray-600">
                Platforms and tools <QBricksText /> works with.
              </p>
              <ul className="mt-6 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
                {logos.map((logo) => (
                  <li key={logo.name} className="flex h-10 min-w-0 items-center justify-center">
                    <Image src={logo.src} alt={logo.name} width={logo.w} height={logo.h} sizes="160px" className={`w-auto max-w-full object-contain ${logo.cls}`} />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Where a bank can start */}
      <section id="use-cases" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-y-8 lg:grid-cols-[0.9fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-6">
            <div>
              <p className="eyebrow mb-3">Use cases</p>
              <h2 className="h-section">Where a bank can start.</h2>
              <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
                Six areas where data has to be current, checked and traceable. Each one gives the aim, not a client result.
              </p>
            </div>
            <Reveal className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <ul className="divide-y divide-black/10 border-y border-black/10 lg:mt-1">
                {useCases.map((uc) => (
                  <li key={uc.id}>
                    <Link
                      href={`/solutions#${uc.id}`}
                      className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-4 sm:grid-cols-[13rem_minmax(0,1fr)_auto] sm:gap-x-6"
                    >
                      <span className="col-start-1 font-black leading-tight tracking-tight text-q-ink transition-colors group-hover:text-q-brand-deep">{uc.label}</span>
                      <span className="col-start-1 text-[15px] leading-relaxed text-q-gray-600 sm:col-start-2">{uc.aim}</span>
                      <ArrowRight className="col-start-2 row-span-2 row-start-1 h-4 w-4 text-q-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-q-brand-deep sm:col-start-3 sm:row-span-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
            <p className="lg:col-start-1 lg:row-start-2">
              <Link href="/solutions" className={textLink}>
                See the use cases <ArrowRight className="h-4 w-4" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Who is behind it */}
      <section className="border-t border-black/5 bg-white py-12 lg:py-14">
        <div className="container-x">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between md:gap-12">
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-10">
              <InfiniumLockup className="w-fit shrink-0 text-[24px]" />
              <p className="max-w-2xl leading-relaxed text-q-gray-700">
                <QBricksText /> is developed and owned by Infinium Consulting B.V., based in Amsterdam. Infinium delivers data, AI and transformation programmes, and built <QBricksText /> for that work.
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
