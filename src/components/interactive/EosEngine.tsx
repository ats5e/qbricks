"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
    range: ["0.0s", "50.6s per TB"],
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
    range: ["0.0s", "14.5s"],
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
    range: ["0.0s", "266.7s"],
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
      <section className="relative overflow-hidden border-b border-black/5 pb-24 page-hero">

        <div className="container-x relative z-10 text-center">
          {/* Placing line (Dec 2026 overhaul): the only addition to David's hero. */}
          <p className="eyebrow mb-5">
            EOS is the engine inside <QBricksText />.
          </p>

          <motion.h1 {...fadeUp} transition={{ duration: 0.7 }} className="h-display mx-auto max-w-4xl">
            Meet <span className="text-q-brand-ember">EOS</span>.
          </motion.h1>

          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mx-auto mt-7 max-w-2xl text-xl leading-relaxed text-q-gray-700 [text-wrap:balance]">
            Built on Apache DataFusion, Arrow-native streaming and Vortex, EOS represents the next generation of SQL engines. It runs an organisation&apos;s entire pipeline estate at lightning speed and with minimal compute cost. EOS powers <QBricksText />.
          </motion.p>

          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.12 }} className="mx-auto mt-6 text-[clamp(1.15rem,2vw,1.4rem)] font-black tracking-tight text-q-ink">
            Streaming data. No Spark. <span className="text-q-brand-deep">Low compute.</span>
          </motion.p>

          {/* The single sitewide call to action (Dec 2026 overhaul). */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href={CTA.href} className="btn-primary">
              {CTA.label} <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href={SECONDARY_CTA.href} className="btn-secondary">
              {SECONDARY_CTA.label}
            </Link>
          </div>

          <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.16 }} className="mx-auto mt-14 grid max-w-5xl gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
            {heroStats.map((stat) => (
              <a
                key={stat.label}
                href="#benchmarks"
                className="premium-card block p-7 transition-colors hover:border-q-brand/40"
              >
                <p className="text-sm font-bold text-q-gray-600">{brand(stat.label)}</p>
                <p className="mt-3 text-[2.75rem] font-black leading-none tracking-tight text-q-ink">
                  {brand(stat.value)}
                  <span className="text-q-brand-ember">{brand(stat.unit)}</span>
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-q-gray-600">{nb(stat.detail)}</p>
              </a>
            ))}
          </motion.div>

          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.18 }} className="mx-auto mt-4 max-w-5xl text-left text-xs leading-relaxed text-q-gray-500">
            {nb("* Workloads derived from the TPC-H and TPC-DS benchmarks. Our own test runs. Results are not audited and are not comparable to published TPC-H or TPC-DS results.")}
          </motion.p>

          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.2 }} className="mt-5 text-sm text-q-gray-500">
            {nb("Our own test runs on workloads derived from TPC-H and TPC-DS. Not independently audited.")}
          </motion.p>

          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.24 }} className="mx-auto mt-10 max-w-2xl text-xl font-black leading-snug tracking-tight text-q-ink">
            From system of record to data product, available for consumption via a Python SDK, in{" "}
            <span className="text-q-brand-ember">minutes.</span>
          </motion.p>
        </div>
      </section>

      {/* Benchmarks */}
      <section id="benchmarks" className="section-y scroll-mt-24 border-b border-black/5 bg-white">
        <div className="container-x">
          <motion.p {...fadeUp} className="eyebrow mb-5">Benchmarked</motion.p>
          <motion.h2 {...fadeUp} transition={{ duration: 0.7 }} className="h-section max-w-3xl">
            From system of record to data product in minutes<span className="text-q-brand-ember">.</span>
          </motion.h2>
          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mt-5 text-lg text-q-gray-700">
            A new era in data management.
          </motion.p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-q-gray-600">
            {nb("Our own test runs on workloads derived from the TPC-H and TPC-DS benchmarks. Results are not audited and are not comparable to published TPC-H or TPC-DS results. The ingestion and pipeline figures come from two separate runs on different data sizes and hardware: ingestion on nine cloud machines, pipeline builds on one machine. They are batch tests of engine speed, not delivery time at a client.")}
          </p>

          <div className="mt-12 grid gap-5 xl:grid-cols-3">
            {benchmarks.map((b, index) => (
              <motion.article
                key={b.kicker}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="premium-card flex flex-col p-8 md:p-10 xl:grid xl:gap-0 xl:p-8 xl:[grid-row:span_5] xl:[grid-template-rows:subgrid]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-bold text-q-gray-600">{brand(b.kicker)}</span>
                  <span className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-q-gray-700">{nb(b.tag)}</span>
                </div>
                <h3 className="mt-7 text-[clamp(1.6rem,2.6vw,2.2rem)] xl:text-[1.7rem] font-black leading-[1.1] tracking-tight text-q-ink">
                  {nb(b.title)}
                  <span className="text-q-brand-ember">.</span>
                </h3>
                <p className="mt-4 leading-relaxed text-q-gray-600 xl:self-start">{nb(b.text)}</p>

                <div className="mt-auto pt-9">
                  <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.08]">
                    <motion.div
                      className="h-full rounded-full bg-q-brand"
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-q-gray-500">
                    <span>{brand(b.range[0])}</span>
                    <span>{brand(b.range[1])}</span>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10">
                  {b.facts.map((fact) => (
                    <div key={fact.label} className="bg-white p-4 md:p-5 xl:p-3.5">
                      <p className="whitespace-nowrap text-base font-black tracking-tight text-q-ink sm:text-xl xl:text-lg">{brand(fact.value)}</p>
                      <p className="mt-1 text-[13px] text-q-gray-500">{brand(fact.label)}</p>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <IngestFlow />

      {/* The distributed tax */}
      <section className="section-y border-b border-black/5 bg-white">
        <div className="container-x">
          <motion.p {...fadeUp} className="eyebrow mb-5">The distributed tax</motion.p>
          <motion.h2 {...fadeUp} transition={{ duration: 0.7 }} className="h-section max-w-4xl [text-wrap:balance]">
            SQL prompts replace <span className="whitespace-nowrap">hand-built</span> pipelines. Single node<span className="text-q-brand-ember">.</span>
          </motion.h2>
          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mt-5 max-w-3xl text-lg leading-relaxed text-q-gray-700 lg:max-w-5xl">
            <span className="block text-balance">
              Spark splits your data up, runs it in parallel and recompiles it, and you pay for all of that before a single row is processed.
            </span>
            <span className="mt-2 block text-balance">
              EOS removes the coordination layer. Achieve large scale, complex joins{" "}
              <span className="whitespace-nowrap">(60M × 15M rows)</span> in less than a second.
            </span>
          </motion.p>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {nodeStats.map((stat, index) => (
              <motion.div key={stat.label} {...fadeUp} transition={{ duration: 0.6, delay: index * 0.08 }} className="border-l-[3px] border-q-brand pl-5">
                <p className="text-[2.5rem] font-black leading-none tracking-tight text-q-ink">
                  {"prefix" in stat && (
                    <span className="mr-2 text-base font-bold tracking-normal text-q-gray-600">{stat.prefix}</span>
                  )}
                  {brand(stat.value)}
                  <span className="text-q-brand-ember">{brand(stat.unit)}</span>
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-q-gray-600">{brand(stat.label)}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="rounded-3xl border border-black/10 bg-black/[0.03] p-8">
              <p className="text-lg font-black text-q-ink">Today with Spark</p>
              <p className="mt-1 text-sm text-q-gray-500">Distributed cluster · memory-heavy</p>
              <div className="mt-6 flex flex-col gap-2">
                {sparkRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 rounded-xl bg-black/[0.04] px-4 py-3.5 text-[15px]">
                    <span className="text-q-ink">{brand(row.label)}</span>
                    <span className={`shrink-0 text-right text-sm ${row.tax ? "text-q-gray-500" : "text-q-gray-700"}`}>{brand(row.tag)}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-q-gray-600">
                Every Spark billing unit comes with a fixed 16 GB of DRAM. Memory prices are rising fast, so you&apos;re locked into a rising market.
              </p>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="rounded-3xl border border-q-brand/40 bg-white p-8">
              <p className="text-lg font-black text-q-ink">With EOS</p>
              <p className="mt-1 text-sm text-q-gray-500">One right-sized VM node</p>
              <div className="mt-6 flex flex-col gap-2">
                {eosRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 rounded-xl bg-black/[0.04] px-4 py-3.5 text-[15px]">
                    <span className="text-q-ink">{brand(row.label)}</span>
                    <span className={`shrink-0 text-right text-sm font-bold ${row.accent ? "text-q-brand-dark" : "text-q-gray-700"}`}>{brand(row.tag)}</span>
                  </div>
                ))}
                <div className="rounded-xl border border-q-brand/45 bg-white px-4 py-4 text-[15px] leading-relaxed text-q-ink">
                  Insulate your organisation from rising compute costs, memory shortages and environmental and geopolitical impact.
                </div>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-q-gray-600">One committed line item for pipeline compute.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why EOS is different */}
      <section className="section-y bg-white">
        <div className="container-x">
          <motion.h2 {...fadeUp} className="h-section">
            Why EOS is different<span className="text-q-brand-ember">.</span>
          </motion.h2>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((item, index) => (
              <motion.div
                key={item.n}
                {...fadeUp}
                transition={{ duration: 0.6, delay: (index % 3) * 0.06 }}
                className="flex h-full flex-col rounded-3xl border border-black/10 bg-black/[0.03] p-7 transition-colors duration-300 hover:border-q-brand/40"
              >
                <p className="text-sm font-black text-q-brand-deep">{brand(item.n)}</p>
                <h3 className="mt-4 text-lg font-black tracking-tight text-q-ink">{brand(item.t)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-q-gray-600">{nb(item.d)}</p>
              </motion.div>
            ))}
          </div>

          <p className="mx-auto mt-16 max-w-5xl text-center text-xs leading-relaxed text-q-gray-500">{nb(basis)}</p>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
