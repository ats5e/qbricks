"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { IngestFlow } from "@/components/interactive/IngestFlow";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { CTA, SECONDARY_CTA } from "@/lib/story";

// Copy follows David's revised EOS page (28 Sept 2026), rewritten in plain language for a customer
// reader on 8 Dec 2026 at Jack's request. Figures follow David's 8 Dec 2026 test results, the same
// ones as /product/compute-savings. Engine detail sits in the "Under the bonnet" fold.

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-90px" },
  // Lets the no-script and print rules (layout.tsx, globals.css) show these blocks without the animation.
  "data-fade": "",
} as const;

const heroStats = [
  { label: "Loading data", value: "50.6", unit: "seconds per TB", detail: "Raw CSV files, on nine machines and a coordinator." },
  { label: "Building pipelines", value: "About 15", unit: "seconds", detail: "22 complex queries across 866 million records, on one machine." },
  { label: "Answering questions", value: "144 to 210", unit: "seconds", detail: "99 demanding queries across 1 TB of data, on three machines and a coordinator." },
];

const benchmarks = [
  {
    kicker: "01 · Loading data",
    tag: "Raw CSV files",
    title: "1 TB of raw data loaded every 50.6 seconds",
    text: "We loaded 12 TB of raw CSV files, 86.6 billion records, in just over ten minutes on nine cloud machines and a coordinator. Every table was checked. With every check included, it was about 60 seconds per TB.",
    facts: [
      { value: "12 TB", label: "Raw CSV files, in one run" },
      { value: "86.6 BN", label: "Records loaded" },
      { value: "€0.48", label: "Compute per TB for the timed load" },
    ],
  },
  {
    kicker: "02 · Building pipelines",
    tag: "One machine",
    title: "22 complex queries across 866 million records in about 15 seconds",
    text: "This test uses a standard set of 22 demanding queries, the kind of joins and calculations a real pipeline does. It ran on one machine, with no cluster. The best run took 14.8 seconds and the typical run just under 16.",
    facts: [
      { value: "22", label: "Queries, set by the test" },
      { value: "866M", label: "Records" },
      { value: "1", label: "Machine, no cluster" },
    ],
  },
  {
    kicker: "03 · Answering questions",
    tag: "1 TB of data",
    title: "99 demanding queries across 1 TB in 144 to 210 seconds",
    text: "This test runs 99 analytical queries, the kind behind reports and dashboards. It ran on three machines and a coordinator. Four full passes took between 144 and 210 seconds. One check is still open: seven queries returned row counts that differ from the reference counts.",
    facts: [
      { value: "99", label: "Queries in each pass" },
      { value: "4", label: "Full passes, after a warm-up" },
      { value: "3", label: "Machines, plus a coordinator" },
    ],
  },
];

const nodeStats = [
  { prefix: "up to", value: "−85", unit: "%", label: "Compute on each job you move. This is our estimate.", image: false },
  { value: "1", unit: "machine", label: "The machine in our own pipeline test costs about $31 a day at cloud list price.", image: true },
];

const clusterRows = [
  { label: "The work itself", tag: "the work", tax: false },
  { label: "Passing data between machines", tag: "overhead", tax: true },
  { label: "Spare capacity kept ready for peaks", tag: "overhead", tax: true },
  { label: "Scheduling and minimum charges for each step", tag: "overhead", tax: true },
  { label: "Moving data between services", tag: "overhead", tax: true },
];

const eosRows = [
  { label: "The work itself", tag: "stays", accent: false },
  { label: "Passing data between machines", tag: "removed", accent: true },
  { label: "Spare capacity, minimum charges, transfers", tag: "removed", accent: true },
  { label: "Compute on each job you move (our estimate)", tag: "up to 85% less", accent: true },
];

const features = [
  { n: "01", t: "One machine, not a cluster", d: "Pipeline work runs on one right-sized machine. There is no cluster to size, tune or pay for." },
  { n: "02", t: "Only what has changed", d: "After the first load, EOS picks up changes as they arrive and processes only those." },
  { n: "03", t: "A smaller storage bill too", d: "Data is stored compressed, and EOS works on it without unpacking it first. That shrinks the storage bill as well." },
  { n: "04", t: "A bill you can forecast", d: "Compute for the work you move becomes one committed line item, capped and fixed." },
  { n: "05", t: "Checked and on record", d: "Every record is checked against an agreed data contract. Every step can be audited, and a person stays in the loop." },
  { n: "06", t: "Ready for your data scientists", d: "Data science teams pull checked data products with a few lines of Python. No hand-built pipeline, and no wait on engineering." },
];

// For the engineer who wants to know what EOS is made of. Folded away so it does not slow the buyer down.
const bonnet = [
  "EOS is built on a hardened fork of Apache DataFusion, a proven vectorised query engine, tuned to run on a single machine.",
  "Data moves through the engine in Apache Arrow format from end to end, so nothing is converted between stages. Changes are streamed as they land.",
  "Storage uses the Vortex columnar format, which lets the engine filter and compute directly on compressed data.",
  "EOS is written in Rust: compiled, memory-safe and free of garbage collection. There is no JVM and there are no pauses.",
  "Data contracts follow the Open Data Contract Standard.",
];

const measured = [
  "Loading data: nine Azure D64ds_v5 machines (576 vCPU), plus one to coordinate them, took in 12.082 TB of raw CSV files, 86.6 BN records, in 610.795 seconds. Including source checks and validation, the full run took 723.878 seconds. All eight table counts and the checked samples passed. Timed compute for the load was €0.48 per TB.",
  "Building pipelines: 22 queries derived from TPC-H, a standard industry test, at SF100 scale (about 866M rows), on one machine. The best recorded run took 14.790 seconds. A series of five rounds had a median of 15.852 seconds. The machine in our own pipeline test (32 vCPU, 64 GiB) costs about $31 a day at cloud list price.",
  "Answering questions: 99 analytical queries derived from TPC-DS at 1 TB, on three machines plus one to coordinate them. After a warm-up, four complete passes took 209.54, 159.51, 148.86 and 144.11 seconds. All 396 executions completed. Seven of the 99 queries returned row counts that differ from the published reference counts, so independent validation of that run is still open.",
  "Results are unaudited and are not comparable to published TPC-H or TPC-DS results. The three tests ran separately, on different data sizes and hardware. They measure engine speed, not delivery time at a client. The compute reduction of up to 85% is a QBricks engineering estimate. Savings are before the QBricks gain share.",
];

// A white card inside a tile, as on the homepage "how it works" tile.
const card = "rounded-[1.25rem] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_24px_-12px_rgba(0,0,0,0.12)]";

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

// Keeps benchmark names and "hand-built" on one line, so a line never breaks at their hyphen.
function nb(text: string) {
  return text.split(/(TPC-(?:H|DS)(?:-derived)?|hand-built)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">{part}</span>
    ) : (
      <Fragment key={i}>{brand(part)}</Fragment>
    ),
  );
}

export function EosEngine() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5 pb-16 page-hero lg:pb-24">

        {/* The hero uses the CSS entrance (hero-in), so its text is in the page without JavaScript. */}
        <div className="container-x hero-in relative z-10 text-center">
          {/* Placing line and plain-words lead (Dec 2026 overhaul): the only additions to David's hero. */}
          <p className="eyebrow mb-5">
            The engine inside <QBricksText />
          </p>

          <h1 className="h-display mx-auto max-w-4xl">
            Meet <span className="text-q-brand-ember">EOS</span>.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl font-display text-xl font-medium leading-snug tracking-tight text-q-ink [text-wrap:pretty] sm:text-2xl">
            EOS is why your data pipelines run on one machine in place of a cluster of many. Less computing power for the same work means a smaller bill.
          </p>

          <p className="mx-auto mt-6 text-[clamp(1.15rem,2vw,1.4rem)] font-display font-medium tracking-tight text-q-ink">
            Streaming data. Low compute. <span className="text-q-brand-deep">A bill you can forecast.</span>
          </p>

          {/* The single sitewide call to action (Dec 2026 overhaul). */}
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link href={CTA.href} className="btn-primary">
              {CTA.label} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={SECONDARY_CTA.href} className="btn-secondary">
              {SECONDARY_CTA.label}
            </Link>
          </div>

          {/* The three headline figures, one tile each: quiet label, large light figure, the conditions beneath. */}
          <div className="mt-14 grid gap-4 text-left lg:mt-20 lg:grid-cols-3 lg:gap-5">
            {heroStats.map((stat) => (
              <a
                key={stat.label}
                href="#benchmarks"
                className="tile group block px-6 py-8 transition-colors hover:bg-q-panel-hover sm:px-9 sm:py-10 lg:px-8 xl:px-10"
              >
                <p className="font-display text-xl font-medium tracking-tight text-q-ink">{brand(stat.label)}</p>
                <p className="mt-6 font-display text-[clamp(2.75rem,4.2vw,4rem)] font-light leading-none tracking-[-0.04em] text-q-brand-ember">
                  {stat.value}
                </p>
                <p className="mt-2 text-q-gray-500">{stat.unit}</p>
                <p className="mt-5 max-w-sm leading-relaxed text-q-gray-700">{stat.detail}</p>
              </a>
            ))}
          </div>

          <p className="mt-8 text-left text-xs leading-relaxed text-q-gray-500">
            These are our own test runs. They are not independently audited, and one check on the query test is still open.
          </p>

          <p className="h-sub mx-auto mt-12 max-w-3xl lg:mt-16">
            From your source systems to a data product your team can use. Our aim is{" "}
            <span className="text-q-brand-ember">hours, not months.</span>
          </p>
        </div>
      </section>

      {/* Benchmarks */}
      <section id="benchmarks" className="section-y-sm scroll-mt-24 border-b border-black/5 bg-white">
        <div className="container-x">
          {/* Plain-words bridge (Dec 2026 overhaul) for the reader who arrives from "See the test results".
              It sits in front of David's figures and changes none of them. Not animated, so it reads without JavaScript. */}
          <div className="tile mb-16 grid lg:mb-24 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
              <p className="eyebrow mb-3">In plain words</p>
              <h2 className="h-sub">What we tested, and what it means for the bill.</h2>
              <div className="mt-5 max-w-2xl space-y-4 leading-relaxed text-q-gray-700">
                <p>
                  We ran three tests of EOS, our engine: how fast it takes data in, how fast it builds data pipelines (the jobs that move and shape your data) and how fast it answers queries. The pipeline test ran on one machine. The large first load, 12 TB at once, ran on nine machines and a coordinator. The query test ran on three. After the first load, only what has changed is moved.
                </p>
                <p>
                  A cluster pays to split work up, pass it between machines and put it back together. One machine does none of that. So the compute bill for the work you move is far lower, capped and fixed. Our estimate is up to 85% less compute on each job you move. The machine in our own pipeline test costs about $31 a day at cloud list price.
                </p>
                <p>
                  These are our own test runs, not independently audited. That is why we offer to run one of your own data jobs and show you the compute bill before and after.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                <Link href={CTA.href} data-cta="EOS plain words: Request a demo" className={textLink}>
                  {CTA.label} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/resources/cost-calculator" className={textLink}>
                  Model it on your own numbers <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="relative min-h-[220px]">
              <Image
                src="/assets/brand/eos-bar.webp"
                alt="Many small red glass cubes gathering into one large block"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="tile-img object-cover object-[78%_50%]"
              />
            </div>
          </div>

          <p className="eyebrow mb-3">The tests</p>
          <h2 className="h-section max-w-3xl">
            Three tests, with the conditions for each<span className="text-q-brand-ember">.</span>
          </h2>
          <p className="mt-6 max-w-3xl leading-relaxed text-q-gray-600">
            {nb("Each test ran separately, on different data sizes and hardware. They measure engine speed, not delivery time at a client. The pipeline and query tests use workloads derived from TPC-H and TPC-DS, two standard industry tests. Results are not audited and are not comparable to published TPC-H or TPC-DS results.")}
          </p>

          {/* Three results, one tile each. Below xl a tile is two columns (claim left, detail right); from xl the three stand side by side with the facts card at the foot. */}
          <div className="mt-12 grid gap-4 lg:mt-16 lg:gap-5 xl:grid-cols-3">
            {benchmarks.map((b, index) => (
              <motion.article
                key={b.kicker}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="tile flex flex-col px-6 py-8 sm:px-9 sm:py-10 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-12 lg:px-10 xl:flex xl:px-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 lg:col-span-2">
                  <span className="font-display text-lg font-medium tracking-tight text-q-ink">{brand(b.kicker)}</span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-q-gray-700">{nb(b.tag)}</span>
                </div>
                <h3 className="mt-7 max-w-3xl font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-medium leading-[1.1] tracking-tight text-q-ink lg:row-span-2 lg:self-start xl:text-[1.75rem]">
                  {nb(b.title)}
                  <span className="text-q-brand-ember">.</span>
                </h3>
                <p className="mt-5 max-w-3xl leading-relaxed text-q-gray-700 lg:col-start-2 lg:mt-7 lg:self-start xl:mt-5">{nb(b.text)}</p>

                <div className="pt-8 lg:col-start-2 lg:self-start xl:mt-auto xl:self-stretch">
                  <div className={`${card} divide-y divide-black/10 px-5 lg:px-6`}>
                    {b.facts.map((fact) => (
                      <div key={fact.label} className="grid grid-cols-[6.75rem_minmax(0,1fr)] items-baseline gap-x-4 py-4">
                        <p className="whitespace-nowrap font-display text-2xl font-light tracking-tight text-q-brand-ember">{brand(fact.value)}</p>
                        <p className="text-sm leading-snug text-q-gray-700">{brand(fact.label)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <IngestFlow />

      {/* Why it costs less */}
      <section className="section-y-sm border-b border-black/5 bg-white">
        <div className="container-x">
          <motion.p {...fadeUp} className="eyebrow mb-3">Why it costs less</motion.p>
          <motion.h2 {...fadeUp} transition={{ duration: 0.7 }} className="h-section max-w-4xl [text-wrap:balance]">
            One machine does the work a cluster is paid to coordinate<span className="text-q-brand-ember">.</span>
          </motion.h2>
          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700">
            A cluster splits your data up, passes it between machines and puts it back together. You pay for all of that on top of the work itself. EOS runs pipeline work on one machine, so that cost goes away.
          </motion.p>

          <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
            {nodeStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className={`tile flex flex-col ${stat.image ? "lg:col-span-7 lg:min-h-[19rem] lg:justify-center" : "lg:col-span-5"}`}
              >
                <div className={`relative z-10 px-6 py-8 sm:px-9 sm:py-10 lg:px-10 ${stat.image ? "lg:max-w-[52%]" : ""}`}>
                <p className="font-display text-[clamp(3.5rem,6.4vw,6rem)] font-light leading-none tracking-[-0.04em] text-q-brand-ember">
                  {"prefix" in stat && (
                    <span className="mr-2 font-sans text-base font-semibold tracking-normal text-q-gray-600">{stat.prefix}</span>
                  )}
                  {stat.value}
                  {stat.unit === "%" ? stat.unit : <span className="ml-2 text-[0.3em] font-normal tracking-normal text-q-gray-500">{stat.unit}</span>}
                </p>
                <p className="mt-5 max-w-sm text-lg leading-relaxed text-q-gray-700">{brand(stat.label)}</p>
                </div>
                {stat.image && (
                  <div className="relative mt-auto aspect-[21/9] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[48%]">
                    <Image
                      src="/assets/brand/hero-why.webp"
                      alt="One red glass cube standing on a floor of clear glass cubes"
                      fill
                      sizes="(min-width: 1024px) 400px, 100vw"
                      className="tile-img object-cover object-[78%_100%]"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Before and after: two white cards, rows on hairlines, footers on one line. */}
          <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-2 lg:gap-6">
            <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="flex flex-col rounded-3xl border border-black/10 bg-white p-7 md:p-10">
              <p className="font-display text-2xl font-medium tracking-tight text-q-ink">Today, on a cluster</p>
              <p className="mt-1.5 text-sm text-q-gray-500">Many machines, working in parallel</p>
              <div className="mt-7 divide-y divide-black/10 border-y border-black/10">
                {clusterRows.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 py-4">
                    <span className="text-q-ink">{brand(row.label)}</span>
                    <span className={`shrink-0 text-right text-sm ${row.tax ? "text-q-gray-500" : "text-q-gray-700"}`}>{brand(row.tag)}</span>
                  </div>
                ))}
              </div>
              <p className="mt-auto pt-7 text-sm leading-relaxed text-q-gray-600">
                Cluster compute is often billed in units that include a fixed amount of memory. Memory prices are rising, so the bill rises with them.
              </p>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="flex flex-col rounded-3xl border border-q-brand/40 bg-white p-7 md:p-10">
              <p className="font-display text-2xl font-medium tracking-tight text-q-ink">With EOS</p>
              <p className="mt-1.5 text-sm text-q-gray-500">One right-sized machine for pipeline work</p>
              <div className="mt-7 divide-y divide-black/10 border-y border-black/10">
                {eosRows.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 py-4">
                    <span className="text-q-ink">{brand(row.label)}</span>
                    <span className={`shrink-0 text-right text-sm font-semibold ${row.accent ? "text-q-brand-deep" : "text-q-gray-700"}`}>{brand(row.tag)}</span>
                  </div>
                ))}
                <div className="py-5 font-display text-lg font-medium leading-snug tracking-tight text-q-ink">
                  Less exposure to rising compute prices and memory shortages, and a smaller energy footprint.
                </div>
              </div>
              <p className="mt-auto pt-7 text-sm leading-relaxed text-q-gray-600">One committed line item for pipeline compute.</p>
            </motion.div>
          </div>

          <p className="mt-8">
            <Link href="/sustainability" className={textLink}>
              See the energy and carbon model <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* Why EOS is different */}
      <section className="section-y-sm bg-white">
        <div className="container-x">
          <motion.h2 {...fadeUp} className="h-section">
            What EOS gives you<span className="text-q-brand-ember">.</span>
          </motion.h2>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
            {features.map((item, index) => (
              <motion.div
                key={item.n}
                {...fadeUp}
                transition={{ duration: 0.6, delay: (index % 3) * 0.06 }}
                className="tile px-6 py-8 sm:px-9 sm:py-10 lg:px-8 xl:px-10"
              >
                <p className="font-display text-[3.25rem] font-light leading-none tracking-[-0.04em] text-q-brand-ember md:text-[4rem]">{brand(item.n)}</p>
                <div>
                  <h3 className="mt-6 font-display text-2xl font-medium tracking-tight text-q-ink">{brand(item.t)}</h3>
                  <p className="mt-2.5 leading-relaxed text-q-gray-700">{nb(item.d)}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2 lg:gap-5">
            {[
              { summary: "Under the bonnet, for your engineers", paragraphs: bonnet },
              { summary: "How we measured", paragraphs: measured },
            ].map((fold) => (
              <details key={fold.summary} className="group rounded-3xl border border-black/10 bg-white px-6 py-5 sm:px-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium tracking-tight text-q-ink [&::-webkit-details-marker]:hidden">
                  {fold.summary}
                  <ArrowRight className="h-4 w-4 shrink-0 text-q-brand-deep transition-transform group-open:rotate-90" />
                </summary>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-q-gray-600">
                  {fold.paragraphs.map((para) => (
                    <p key={para}>{nb(para)}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
