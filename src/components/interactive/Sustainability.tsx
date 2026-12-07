"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { CTA, SECONDARY_CTA } from "@/lib/story";

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-90px" },
  // Lets the no-script and print rules (layout.tsx, globals.css) show these blocks without the animation.
  "data-fade": "",
} as const;

// Dec 2026 review: David's figures are unchanged. Labels now say they are modelled, not a client result.
const headlineStats = [
  { value: "−88", unit: "%", label: "Energy per year in our modelled example, same pipeline" },
  { value: "9", unit: "×", label: "Smaller provisioned compute in our modelled example" },
  { value: "40", unit: "%", label: "Of the data-centre estate is pipeline compute (our working assumption), the layer QBricks addresses" },
  { value: "−96", unit: "%", label: "Annual platform cost in our modelled example, same workload" },
];

const workedExample = [
  { dimension: "Provisioned compute", qbricks: "1 VM · 32 vCPU / 64 GiB", warehouse: "≈ 280 vCPU-equivalent", delta: "9× smaller" },
  { dimension: "Power at the wall", qbricks: "~0.29 kW", warehouse: "~2.3 kW", delta: "−87%" },
  { dimension: "Energy per year", qbricks: "~2.5 MWh", warehouse: "~20.2 MWh", delta: "−88%" },
  { dimension: "CO₂ per year", qbricks: "~0.9 tCO₂e", warehouse: "~7.5 tCO₂e", delta: "−6.6 t" },
  { dimension: "Annual platform cost", qbricks: "$7,300", warehouse: "$196,224", delta: "−96%" },
];

const scaleCards = [
  {
    value: "10 to 42",
    unit: "GW",
    text: "In our model: off the 2030 global demand curve, depending on adoption, up to a fifth of forecast capacity.",
  },
  {
    value: "420",
    unit: "sites",
    text: "In our model: 100 MW data centres that would not need to be built in the full-potential case, 105 in a cautious forecast.",
  },
  {
    value: "~115",
    unit: "Mt CO₂",
    text: "Modelled as avoided per year in that case, more than Belgium’s annual emissions, plus ~260 TWh of electricity and ~130 bn litres of cooling water.",
  },
];

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

const basis =
  "Basis: Infinium QBricks impact model, Aug 2026, modelled scenarios, not predictions. Worked example: illustrative energy model, provisioned capacity × 8,760 h; QBricks on Azure D32als_v6, ~7.5 W/vCPU incl. server overhead, PUE 1.2; warehouse ≈ 560 slots (~0.5 vCPU-eq/slot), PUE 1.1; grid average 0.37 kg CO₂/kWh. Pipeline share of estate: working assumption 40%, stress-tested at 20 to 30%; internal estimate, not externally sourced. Cost savings are subject to the QBricks gain share, not shown here.";

export function Sustainability() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5 pb-24 page-hero">
        <div className="absolute inset-0 -z-0">
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        </div>

        {/* The hero uses the CSS entrance (hero-in), so its text is in the page without JavaScript. */}
        <div className="container-x hero-in relative z-10 text-center">
          <p className="eyebrow mb-5">Sustainability</p>

          <h1 className="h-display mx-auto max-w-4xl">
            Less compute. Less <span className="text-q-brand-ember">carbon</span>.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:text-xl">
            <QBricksText /> runs the same pipeline work on far less compute. Less compute means less energy, and less energy means less carbon. This page shows how much, in modelled scenarios, not predictions.
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link href={CTA.href} className="btn-primary">
              {CTA.label} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={SECONDARY_CTA.href} className="btn-secondary">
              {SECONDARY_CTA.label}
            </Link>
          </div>
        </div>
      </section>

      {/* Headline stats */}
      <section className="border-b border-black/5 bg-white section-y-sm">
        <div className="container-x">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {headlineStats.map((stat, index) => (
              <motion.div
                key={stat.value + stat.unit}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="border-l-[3px] border-q-brand pl-5"
              >
                <p className="text-[2.5rem] font-black leading-none tracking-tight text-q-ink">
                  {brand(stat.value)}
                  <span className="text-q-brand-ember">{brand(stat.unit)}</span>
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-q-gray-600">{brand(stat.label)}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-q-gray-600">
            Modelled figures from the illustrative worked example below. They are not measured and not a client result.
          </p>
        </div>
      </section>

      {/* Worked example */}
      <section className="section-y relative overflow-hidden border-b border-black/5 bg-white">

        <div className="container-x relative z-10">
          <motion.p {...fadeUp} className="eyebrow mb-5">Worked example</motion.p>
          <motion.h2 {...fadeUp} transition={{ duration: 0.7 }} className="max-w-3xl text-[clamp(2rem,4vw,3.1rem)] font-black leading-[1.05] tracking-tight text-q-ink">
            One pipeline, restated as a carbon overview.
          </motion.h2>
          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mt-5 max-w-3xl text-lg leading-relaxed text-q-gray-700">
            An illustrative example, not a client result: a financial crime risk management (FCRM) pipeline, 3 runs a day, 1,095 runs a year, modelled on one <QBricksText /> machine against a cloud warehouse we assume is provisioned at about 280 vCPU-equivalent.
          </motion.p>

          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.12 }} className="premium-card mt-12 hidden overflow-x-auto md:block" tabIndex={0} role="region" aria-label="Annual energy, cost and emissions comparison">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/10">
                  <th className="px-6 py-5 text-sm font-bold text-q-ink">Dimension</th>
                  <th className="px-6 py-5 text-sm font-bold text-q-brand-deep"><QBricksText /> · one machine (modelled)</th>
                  <th className="px-6 py-5 text-sm font-bold text-q-ink">Cloud warehouse, provisioned (assumed)</th>
                  <th className="px-6 py-5 text-right text-sm font-bold text-q-ink">Delta</th>
                </tr>
              </thead>
              <tbody>
                {workedExample.map((row) => (
                  <tr key={row.dimension} className="border-b border-black/[0.07] last:border-0">
                    <td className="px-6 py-4 text-[15px] font-bold text-q-ink">{brand(row.dimension)}</td>
                    <td className="px-6 py-4 text-[15px] text-q-gray-700">{brand(row.qbricks)}</td>
                    <td className="px-6 py-4 text-[15px] text-q-gray-600">{brand(row.warehouse)}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-right text-[15px] font-black text-q-brand-deep">{brand(row.delta)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* Phones: the same rows stacked, so every column is visible without sideways scrolling. */}
          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.12 }} className="mt-10 grid gap-4 md:hidden">
            {workedExample.map((row) => (
              <div key={row.dimension} className="premium-card p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-base font-bold text-q-ink">{brand(row.dimension)}</h3>
                  <p className="shrink-0 text-base font-black text-q-brand-deep">{brand(row.delta)}</p>
                </div>
                <dl className="mt-4 space-y-3 text-[15px]">
                  <div>
                    <dt className="text-sm font-bold text-q-brand-deep"><QBricksText /> · one machine (modelled)</dt>
                    <dd className="mt-0.5 text-q-gray-700">{brand(row.qbricks)}</dd>
                  </div>
                  <div className="border-t border-black/[0.07] pt-3">
                    <dt className="text-sm font-bold text-q-gray-600">Cloud warehouse, provisioned (assumed)</dt>
                    <dd className="mt-0.5 text-q-gray-600">{brand(row.warehouse)}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </motion.div>

          <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.16 }} className="mt-8 max-w-4xl text-[15px] leading-relaxed text-q-gray-700">
            In this model, 6.6 tCO₂e a year is roughly 1.4 passenger cars, for <em className="not-italic font-black text-q-ink">one</em> pipeline. Scaled to ~300 such pipelines, our assumption for a typical tier-2 bank, the same model gives ~5.3 GWh and ~2,000 tCO₂e avoided a year. Modelled, not measured.
          </motion.p>
          <p className="mt-5">
            <Link href="/resources/cost-calculator" className={textLink}>
              Model it on your own numbers <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* The quiet 40% */}
      <section className="section-y relative overflow-hidden bg-white">

        <div className="container-x relative z-10">
          <motion.h2 {...fadeUp} className="max-w-3xl text-[clamp(2rem,4vw,3.1rem)] font-black leading-[1.05] tracking-tight text-q-ink">
            The quiet 40% of the data centre, on our assumption.
          </motion.h2>
          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mt-5 max-w-3xl text-lg leading-relaxed text-q-gray-700">
            Data preparation and pipelines (ETL, clusters, orchestration, warehouse transforms) account for roughly 40% of today’s data-centre compute estate. That is our impact model’s working assumption, not an external figure, and we stress-test it at 20 to 30%. Our estimate is up to 85% less compute per job moved to EOS, the engine inside <QBricksText />. At scale, in our model, that is capacity that would not have to be built.
          </motion.p>
          <p className="mt-5">
            <Link href="/eos#benchmarks" className={textLink}>
              See the test results <ArrowRight className="h-4 w-4" />
            </Link>
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {scaleCards.map((card, index) => (
              <motion.div
                key={card.unit}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="border-l-[3px] border-q-brand pl-5"
              >
                <p className="text-[2.5rem] font-black leading-none tracking-tight text-q-ink">
                  {brand(card.value)} <span className="text-q-brand-ember">{brand(card.unit)}</span>
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-q-gray-600">{brand(card.text)}</p>
              </motion.div>
            ))}
          </div>

          <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="mt-10 max-w-5xl text-xs leading-relaxed text-q-gray-500">
            {brand(basis)}
          </motion.p>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
