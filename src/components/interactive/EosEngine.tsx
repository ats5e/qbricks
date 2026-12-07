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

// Copy follows David's revised EOS page (28 Sept 2026). Ingestion figures follow the
// Ingest Performance Report v3.2 (per TB, 29 Sept 2026), per David on 5 Oct 2026.

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-90px" },
  // Lets the no-script and print rules (layout.tsx, globals.css) show these blocks without the animation.
  "data-fade": "",
} as const;

// Dec 2026 review: no figure, tile or table row changed. Labels only: "derived", "estimated",
// "up to ... (our estimate)" and the hardware basis now sit beside the figures they qualify.
// Query card and TPC footnote per David, 21 Oct 2026; query figures from his "EOS vs Spark" slide (25 Oct 2026).
const heroStats = [
  { label: "Ingestion", value: "50.6", unit: "s", detail: "per TB of raw CSV · €0.48 compute per TB · single run on nine cloud machines" },
  { label: "Complex pipeline builds", value: "14.5", unit: "s", detail: "866M records · full 22-query TPC-H-derived suite* · one machine" },
  { label: "Query", value: "266.7", unit: "s", detail: "1.81× Spark's estimated speed · all 99 TPC\u2011DS\u2011derived queries at 1\u00a0TB*" },
];

const benchmarks = [
  {
    kicker: "01 · Ingestion",
    tag: "CSV at scale",
    title: "1 TB of CSV ingested every 50.6 seconds. €0.48 compute per TB",
    text: "Raw, uncompressed CSV turned into governed, query-ready data at 71 TB an hour. Measured on a single 12.08 TB run of 86.6 BN records on nine cloud machines (576 vCPU), 29 Sept 2026, with every table validated.",
    facts: [
      { value: "12.08 TB", label: "Raw CSV, one run, nine machines" },
      { value: "86.6 BN", label: "Records" },
      { value: "€0.48", label: "Compute per TB" },
    ],
  },
  {
    kicker: "02 · Complex pipeline builds",
    tag: "TPC-H-derived, SF100",
    title: "866M records through the full TPC-H-derived suite in 14.5 seconds",
    text: "Our workload is derived from TPC-H, the industry-standard analytics benchmark: one retail schema and 22 fixed queries of joins, aggregations and sub-queries. It ran on one machine. There's no network shuffle or cluster tuning to hide behind, so the result shows pure engine efficiency.",
    facts: [
      { value: "22", label: "Queries, fixed by spec" },
      { value: "8", label: "Tables, ~100 GB" },
      { value: "1 VM", label: "No cluster, no tuning" },
    ],
  },
  {
    kicker: "03 · Query",
    tag: "TPC-DS-derived, 1 TB",
    title: "All 99 TPC-DS-derived queries in 266.7 seconds, 1.81× Spark's estimated speed",
    text: "Our workload is derived from TPC-DS, the industry-standard decision-support benchmark: 99 complex queries of joins, aggregations and sub-queries. EOS finishes the full suite in just over half of Spark's estimated time (0.55×), 81% faster. The Spark time is an estimate, not a measured run. Compiled Rust and no JVM mean less compute on every query.",
    facts: [
      { value: "99", label: "Queries, best of two" },
      { value: "1.81×", label: "Spark's estimated speed" },
      { value: "9.5%", label: "Gain from table statistics" },
    ],
  },
];

const nodeStats = [
  { prefix: "up to", value: "−85", unit: "%", label: "Compute per migrated workload (our estimate)" },
  { value: "−90", unit: "%", label: "Cost per workload vs managed Spark" },
  { value: "1", unit: " VM", label: "32 vCPU / 64 GiB, ≈ $31/day, replaces the cluster (for pipelines)" },
];

const sparkRows = [
  { label: "Executor & driver compute", tag: "the work", tax: false },
  { label: "Shuffle, serialisation, replication", tag: "coordination tax", tax: true },
  { label: "Idle and autoscale headroom", tag: "coordination tax", tax: true },
  { label: "Orchestration and per-step minimums", tag: "coordination tax", tax: true },
  { label: "Cross-service data movement", tag: "coordination tax", tax: true },
];

const eosRows = [
  { label: "The work itself", tag: "remains", accent: false },
  { label: "Shuffle, replication, serialisation", tag: "removed", accent: true },
  { label: "Idle headroom, minimums, transfers", tag: "removed", accent: true },
  { label: "Compute per migrated workload (our estimate)", tag: "up to −85%", accent: true },
];

const features = [
  { n: "01", t: "Forked, not wrapped", d: "A hardened fork of Apache DataFusion, a proven vectorised query core, tuned for the single-node execution path that managed Spark can’t take." },
  { n: "02", t: "Arrow-native streaming", d: "Data moves through the engine as Arrow from end to end, with no serialisation between stages. Incremental changes are streamed as they land." },
  { n: "03", t: "Vortex columnar format", d: "State-of-the-art compression means the engine can filter and compute directly on compressed data." },
  { n: "04", t: "Built with Rust", d: "Compiled, memory-safe and free of garbage collection. No JVM and no pauses mean predictable low latency with a fraction of the memory footprint." },
  { n: "05", t: "Capped compute cost", d: "The whole pipeline estate runs on one right-sized VM as a single committed line item. Compression also shrinks your lakehouse storage bill." },
  { n: "06", t: "Governed by design", d: "Every record is checked against an Open Data Contract Standard contract. Fully auditable, with a human in the loop." },
  { n: "07", t: "Python SDK", d: "Data science teams connect with a few lines of Python and pull governed data products in seconds, with no hand-built pipeline and no wait on engineering." },
  { n: "08", t: "Best-in-class ingestion", d: "1 TB of raw CSV landed every 50.6 seconds, at €0.48 compute per TB. 86.6 BN records ingested in a single 12 TB run on nine cloud machines, with all 8 tables validated." },
  { n: "09", t: "Best-in-class pipeline builds", d: "Complex, multi-join pipelines over 866M records built in 14.5 seconds across the full TPC-H-derived suite, on one machine. Uses managed tables to deliver incremental changes." },
];

const basis =
  "Ingestion: 12.08 TB TPC-H-derived CSV (SF10000), 86.6 BN records in 610.8s on nine Azure D64ds_v5 workers (576 vCPU), so 50.6s and €0.48 timed compute per TB; 8/8 tables validated; single run, 29 Sept 2026 · Pipeline builds: TPC-H SF100 (~866M rows total, lineitem ~600M), 22 queries, single Azure D32als_v6 (32 vCPU / 64 GiB), pay-as-you-go ≈ $31/day at the $1.286/hr US baseline · Query: 99 TPC-DS-derived statements at 1 TB, EOS with table statistics, best of two runs, 266.7s; the Spark time (≈483.6s) is an estimate, not a measured run · Compute reduction: QBricks engineering estimate, up to 85% · Cost savings are subject to the QBricks gain share and aren't shown here.";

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
            EOS is why your data pipelines run on one machine in place of a cluster of many. Below are our own test results, with the conditions for each.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:text-xl">
            Built on Apache DataFusion, Arrow-native streaming and Vortex, EOS represents the next generation of SQL engines. It runs an organisation&apos;s entire pipeline estate at lightning speed and with minimal compute cost. EOS powers <QBricksText />.
          </p>

          <p className="mx-auto mt-6 text-[clamp(1.15rem,2vw,1.4rem)] font-display font-medium tracking-tight text-q-ink">
            Streaming data. No Spark. <span className="text-q-brand-deep">Low compute.</span>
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
                <p className="mt-6 font-display text-[clamp(3.5rem,6.4vw,5.75rem)] font-light leading-none tracking-[-0.04em] text-q-brand-ember">
                  {brand(stat.value)}
                  <span className="ml-1 text-[0.42em] font-normal tracking-normal text-q-gray-500">{brand(stat.unit)}</span>
                </p>
                <p className="mt-5 max-w-sm leading-relaxed text-q-gray-700">{nb(stat.detail)}</p>
              </a>
            ))}
          </div>

          <p className="mt-8 text-left text-xs leading-relaxed text-q-gray-500">
            {nb("* Workloads derived from the TPC-H and TPC-DS benchmarks. Our own test runs. Results are not audited and are not comparable to published TPC-H or TPC-DS results.")}
          </p>

          <p className="h-sub mx-auto mt-12 max-w-3xl lg:mt-16">
            From system of record to data product, available for consumption via a Python SDK, in{" "}
            <span className="text-q-brand-ember">minutes.</span>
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
                  We ran three tests of EOS, our engine: how fast it takes data in, how fast it builds data pipelines (the jobs that move and shape your data) and how fast it answers queries. The pipeline test ran on one machine. The large first load, 12 TB at once, ran on nine. After the first load, only what has changed is moved.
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

          <p className="eyebrow mb-3">Benchmarked</p>
          <h2 className="h-section max-w-3xl">
            From system of record to data product in minutes<span className="text-q-brand-ember">.</span>
          </h2>
          <p className="mt-6 text-lg text-q-gray-700">
            A new era in data management.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-q-gray-600">
            {nb("Our own test runs on workloads derived from the TPC-H and TPC-DS benchmarks. Results are not audited and are not comparable to published TPC-H or TPC-DS results. The ingestion and pipeline figures come from two separate runs on different data sizes and hardware: ingestion on nine cloud machines, pipeline builds on one machine. They are batch tests of engine speed, not delivery time at a client. \"In minutes\" adds up those separate engine timings: it is not a measured end-to-end run from a system of record.")}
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

      {/* The distributed tax */}
      <section className="section-y-sm border-b border-black/5 bg-white">
        <div className="container-x">
          <motion.p {...fadeUp} className="eyebrow mb-3">The distributed tax</motion.p>
          <motion.h2 {...fadeUp} transition={{ duration: 0.7 }} className="h-section max-w-4xl [text-wrap:balance]">
            SQL prompts replace <span className="whitespace-nowrap">hand-built</span> pipelines. Single node<span className="text-q-brand-ember">.</span>
          </motion.h2>
          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 lg:max-w-5xl">
            <span className="block text-balance">
              Spark splits your data up, runs it in parallel and recompiles it, and you pay for all of that before a single row is processed.
            </span>
            <span className="mt-2 block text-balance">
              EOS removes the coordination layer. Achieve large scale, complex joins{" "}
              <span className="whitespace-nowrap">(60M × 15M rows)</span> in less than a second.
            </span>
          </motion.p>

          <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
            {nodeStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className={`tile flex flex-col ${index === 2 ? "lg:col-span-12 lg:min-h-[19rem] lg:justify-center" : "lg:col-span-6"}`}
              >
                <div className={`relative z-10 px-6 py-8 sm:px-9 sm:py-10 lg:px-10 ${index === 2 ? "lg:max-w-[50%]" : ""}`}>
                <p className="font-display text-[clamp(3.5rem,6.4vw,6rem)] font-light leading-none tracking-[-0.04em] text-q-brand-ember">
                  {"prefix" in stat && (
                    <span className="mr-2 font-sans text-base font-semibold tracking-normal text-q-gray-600">{stat.prefix}</span>
                  )}
                  {brand(stat.value)}
                  {brand(stat.unit)}
                </p>
                <p className="mt-5 max-w-sm text-lg leading-relaxed text-q-gray-700">{brand(stat.label)}</p>
                </div>
                {index === 2 && (
                  <div className="relative mt-auto aspect-[21/9] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[55%]">
                    <Image
                      src="/assets/brand/hero-why.webp"
                      alt="One red glass cube standing on a floor of clear glass cubes"
                      fill
                      sizes="(min-width: 1024px) 670px, 100vw"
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
              <p className="font-display text-2xl font-medium tracking-tight text-q-ink">Today with Spark</p>
              <p className="mt-1.5 text-sm text-q-gray-500">Distributed cluster · memory-heavy</p>
              <div className="mt-7 divide-y divide-black/10 border-y border-black/10">
                {sparkRows.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 py-4">
                    <span className="text-q-ink">{brand(row.label)}</span>
                    <span className={`shrink-0 text-right text-sm ${row.tax ? "text-q-gray-500" : "text-q-gray-700"}`}>{brand(row.tag)}</span>
                  </div>
                ))}
              </div>
              <p className="mt-auto pt-7 text-sm leading-relaxed text-q-gray-600">
                Every Spark billing unit comes with a fixed 16 GB of DRAM. Memory prices are rising fast, so you&apos;re locked into a rising market.
              </p>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="flex flex-col rounded-3xl border border-q-brand/40 bg-white p-7 md:p-10">
              <p className="font-display text-2xl font-medium tracking-tight text-q-ink">With EOS</p>
              <p className="mt-1.5 text-sm text-q-gray-500">One right-sized VM node</p>
              <div className="mt-7 divide-y divide-black/10 border-y border-black/10">
                {eosRows.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 py-4">
                    <span className="text-q-ink">{brand(row.label)}</span>
                    <span className={`shrink-0 text-right text-sm font-semibold ${row.accent ? "text-q-brand-deep" : "text-q-gray-700"}`}>{brand(row.tag)}</span>
                  </div>
                ))}
                <div className="py-5 font-display text-lg font-medium leading-snug tracking-tight text-q-ink">
                  Insulate your organisation from rising compute costs, memory shortages and environmental and geopolitical impact.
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
            Why EOS is different<span className="text-q-brand-ember">.</span>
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

          <p className="mt-10 max-w-5xl border-t border-black/10 pt-6 text-xs leading-relaxed text-q-gray-500">{nb(basis)}</p>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
