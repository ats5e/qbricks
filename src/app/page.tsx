import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/interactive/Hero";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { InfiniumLockup } from "@/components/ui/InfiniumLockup";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";
import { ONE_LINE } from "@/lib/story";

export const metadata = pageMeta({
  title: "QBricks | Accelerate AI adoption with streaming data",
  description: ONE_LINE,
  path: "/",
  absolute: true,
});

// The one-pager's own benefit headings (collateral/qbricks-one-pager.html, 3 Nov 2026).
const pillars = [
  {
    title: "AI projects that keep moving",
    text: "Your data science teams test and iterate on governed data in hours, not months of waiting on pipelines. Data products are built from metadata, the description of your data and the rules it must meet, not from hand-built pipelines. QBricks builds the ETL layer, the pipelines that move and shape your data, for you.",
  },
  {
    title: "A compute bill you can forecast",
    text: "The same pipeline work runs on one machine in place of a cluster. We estimate up to 85% less compute, the processing power you pay for, on each job you move to EOS. The compute bill for that pipeline work becomes one committed line item. These figures are compute only: the QBricks fee is separate.",
    link: { label: "Open the calculator", href: "/resources/cost-calculator" },
  },
  {
    title: "Governed from the start",
    text: "Governed means every record is checked and every decision is recorded. Each data product carries its rules (the data contract), its quality score and its history (lineage), so models and agents work on approved data, and Risk, Compliance and Internal Audit can see what happened to it.",
  },
];

// EOS figures exactly as on /eos (src/components/interactive/EosEngine.tsx); each keeps its basis beside it.
const eosFigures = [
  {
    value: "50.6",
    unit: "s",
    label: "to take in 1 TB of raw CSV data, at €0.48 of compute",
    basis: "Single run on nine cloud machines, 29 Sept 2026. 12.08 TB in total.",
  },
  {
    value: "14.5",
    unit: "s",
    label: "to build complex data sets across 866M records",
    basis: "22 queries derived from TPC-H, on one machine (32 vCPU, 64 GiB).",
  },
  {
    value: "266.7",
    unit: "s",
    label: "to run 99 queries across 1 TB of data",
    basis: "Queries derived from TPC-DS, with table statistics. Best of two runs.",
  },
  {
    prefix: "up to",
    value: "85",
    unit: "%",
    label: "less compute per job moved to EOS",
    basis: "Our estimate, yours to test.",
  },
];

// Division of labour as on the platform pages (src/app/resources/qbricks-databricks/page.tsx).
const takesOn = [
  "Connecting to your systems of record",
  "Checking every record against its data contract",
  "Building the pipelines and the data products",
  "Running that work on low-cost compute",
];
const stays = [
  "Hosting and cataloguing your data",
  "BI and analytics",
  "Large-scale engineering and streaming",
  "Machine learning and generative AI",
];

const logos = [
  { name: "Databricks", src: "/assets/partners/Databricks-dark.png", cls: "h-6 max-w-[8rem]" },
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

      {/* How it works: what actually happens */}
      <section id="how-it-works" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">How it works</p>
              <h2 className="h-section">From your systems of record to your AI teams, in four steps.</h2>
            </div>
            <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">
              In most organisations the right data takes months to reach the people building models. Data scientists wait for pipelines to be built by hand, find what is missing, and wait again. <QBricksText /> removes the wait.
            </p>
          </div>
          <div className="mt-12">
            <HowItWorks />
          </div>
          <p className="mt-8">
            <Link href="/product" className={textLink}>
              See each step in detail <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* What you get */}
      <section id="what-you-get" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <p className="eyebrow mb-3">What you get</p>
          <h2 className="h-section max-w-3xl">The right data, fast, at lower cost.</h2>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="premium-card flex flex-col p-7 md:p-8">
                <h3 className="text-[1.35rem] font-black leading-snug tracking-tight text-q-ink">{pillar.title}</h3>
                <p className="mt-4 leading-relaxed text-q-gray-700">{brand(pillar.text)}</p>
                {pillar.link && (
                  <p className="mt-auto pt-6">
                    <Link href={pillar.link.href} className={textLink}>
                      {pillar.link.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EOS: how sure is that */}
      <section id="eos" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">The engine</p>
              <h2 className="h-section">
                EOS, the engine inside <QBricksText />.
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">
              EOS does the work: it takes the data in, builds the pipelines and runs the queries. Three of these figures come from our own test runs, each with the conditions it was measured under. The fourth is our estimate.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto_auto]">
            {eosFigures.map((figure) => (
              <div
                key={figure.label}
                className="premium-card grid gap-y-3 p-6 lg:gap-0 lg:[grid-row:span_3] lg:[grid-template-rows:subgrid]"
              >
                <p className="flex items-baseline gap-2 text-[2.6rem] font-black leading-none tracking-tight text-q-ink">
                  {figure.prefix && <span className="text-base font-bold tracking-normal text-q-gray-600">{figure.prefix}</span>}
                  <span>
                    {figure.value}
                    <span className="text-q-brand-ember">{figure.unit}</span>
                  </span>
                </p>
                <p className="font-bold leading-snug text-q-ink lg:pt-4">{figure.label}</p>
                <p className="text-sm leading-relaxed text-q-gray-600 lg:pt-3">{figure.basis}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-q-gray-600">
              These are our own batch tests of engine speed. They do not measure delivery time at a client: &ldquo;in hours, not months&rdquo; is our stated aim, not a measured result. Not independently audited, and not comparable to published TPC results. Figures are compute only. Cost savings are subject to the <QBricksText /> gain share and are not shown here.
            </p>
            <Link href="/eos#benchmarks" className={`${textLink} shrink-0`}>
              Read the benchmarks <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Nothing to rip out: does it replace what I run, and where does it run */}
      <section id="works-with" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Works with what you run</p>
              <h2 className="h-section">Nothing to rip out.</h2>
              <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
                <QBricksText /> works with Databricks, Microsoft Fabric, Snowflake or your own database. The pipeline work you choose moves to EOS, and everything else stays where it is. The engine runs as a container inside your environment, and data never leaves your tenancy.
              </p>
              <p className="mt-6">
                <Link href="/integrations" className={textLink}>
                  See how it fits each platform <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:pt-10">
              <div>
                <h3 className="border-b border-black/10 pb-3 font-black text-q-ink">
                  <QBricksText /> takes on
                </h3>
                <ul className="divide-y divide-black/[0.08]">
                  {takesOn.map((item) => (
                    <li key={item} className="py-3 leading-snug text-q-gray-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="border-b border-black/10 pb-3 font-black text-q-ink">Your platform keeps</h3>
                <ul className="divide-y divide-black/[0.08]">
                  {stays.map((item) => (
                    <li key={item} className="py-3 leading-snug text-q-gray-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <p className="mt-14 text-center text-sm text-q-gray-600">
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
                The same four steps, pointed at the data behind the work a bank has to get right. The aim in each case is listed here.
              </p>
              <p className="mt-6">
                <Link href="/solutions" className={textLink}>
                  See the use cases <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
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
