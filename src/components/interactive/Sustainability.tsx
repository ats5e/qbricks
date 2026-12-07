"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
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
      <section className="relative overflow-hidden border-b border-black/5 pb-16 page-hero lg:pb-24">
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
          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-4">
            {headlineStats.map((stat, index) => (
              <motion.div
                key={stat.value + stat.unit}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="tile px-6 py-8 sm:px-9 sm:py-10 xl:px-8"
              >
                <p className="font-display text-[clamp(3.5rem,6vw,4.75rem)] font-light leading-none tracking-[-0.04em] text-q-brand-ember">
                  {brand(stat.value)}
                  {brand(stat.unit)}
                </p>
                <p className="mt-5 max-w-xs leading-relaxed text-q-gray-700">{brand(stat.label)}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-q-gray-600">
            Modelled figures from the illustrative worked example below. They are not measured and not a client result.
          </p>
        </div>
      </section>

      {/* Worked example */}
      <section className="section-y-sm relative overflow-hidden border-b border-black/5 bg-white">

        <div className="container-x relative z-10">
          <motion.p {...fadeUp} className="eyebrow mb-3">Worked example</motion.p>
          <motion.h2 {...fadeUp} transition={{ duration: 0.7 }} className="h-section max-w-3xl">
            One pipeline, restated as a carbon overview.
          </motion.h2>
          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700">
            An illustrative example, not a client result: a financial crime risk management (FCRM) pipeline, 3 runs a day, 1,095 runs a year, modelled on one <QBricksText /> machine against a cloud warehouse we assume is provisioned at about 280 vCPU-equivalent.
          </motion.p>

          {/* The comparison as a plain table on hairlines: quiet column labels, the delta as the figure. */}
          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.12 }} className="mt-12 hidden overflow-x-auto md:block lg:mt-16" tabIndex={0} role="region" aria-label="Annual energy, cost and emissions comparison">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/10">
                  <th className="py-4 pr-6 text-sm font-semibold text-q-gray-600">Dimension</th>
                  <th className="px-6 py-4 text-sm font-semibold text-q-brand-deep"><QBricksText /> · one machine (modelled)</th>
                  <th className="px-6 py-4 text-sm font-semibold text-q-gray-600">Cloud warehouse, provisioned (assumed)</th>
                  <th className="py-4 pl-6 text-right text-sm font-semibold text-q-gray-600">Delta</th>
                </tr>
              </thead>
              <tbody>
                {workedExample.map((row) => (
                  <tr key={row.dimension} className="border-b border-black/10">
                    <td className="py-6 pr-6 font-display text-lg font-medium tracking-tight text-q-ink lg:text-xl">{brand(row.dimension)}</td>
                    <td className="px-6 py-6 text-q-ink">{brand(row.qbricks)}</td>
                    <td className="px-6 py-6 text-q-gray-600">{brand(row.warehouse)}</td>
                    <td className="whitespace-nowrap py-6 pl-6 text-right font-display text-[1.75rem] font-light leading-none tracking-[-0.03em] text-q-brand-ember lg:text-[2.25rem]">{brand(row.delta)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* Phones: the same rows stacked, so every column is visible without sideways scrolling. */}
          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.12 }} className="mt-10 divide-y divide-black/10 border-y border-black/10 md:hidden">
            {workedExample.map((row) => (
              <div key={row.dimension} className="py-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-medium tracking-tight text-q-ink">{brand(row.dimension)}</h3>
                  <p className="shrink-0 font-display text-[1.75rem] font-light leading-none tracking-[-0.03em] text-q-brand-ember">{brand(row.delta)}</p>
                </div>
                <dl className="mt-4 grid gap-3">
                  <div>
                    <dt className="text-sm font-semibold text-q-brand-deep"><QBricksText /> · one machine (modelled)</dt>
                    <dd className="mt-0.5 text-q-ink">{brand(row.qbricks)}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-q-gray-600">Cloud warehouse, provisioned (assumed)</dt>
                    <dd className="mt-0.5 text-q-gray-600">{brand(row.warehouse)}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </motion.div>

          <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.16 }} className="mt-8 max-w-3xl leading-relaxed text-q-gray-700">
            In this model, 6.6 tCO₂e a year is roughly 1.4 passenger cars, for <em className="font-semibold not-italic text-q-ink">one</em> pipeline. Scaled to ~300 such pipelines, our assumption for a typical tier-2 bank, the same model gives ~5.3 GWh and ~2,000 tCO₂e avoided a year. Modelled, not measured.
          </motion.p>
          <p className="mt-5">
            <Link href="/resources/cost-calculator" className={textLink}>
              Model it on your own numbers <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* The quiet 40% */}
      <section className="section-y-sm relative overflow-hidden bg-white">

        <div className="container-x relative z-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-center">
          <motion.h2 {...fadeUp} className="h-section max-w-3xl">
            The quiet 40% of the data centre, on our assumption.
          </motion.h2>
          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700">
            Data preparation and pipelines (ETL, clusters, orchestration, warehouse transforms) account for roughly 40% of today’s data-centre compute estate. That is our impact model’s working assumption, not an external figure, and we stress-test it at 20 to 30%. Our estimate is up to 85% less compute per job moved to EOS, the engine inside <QBricksText />. At scale, in our model, that is capacity that would not have to be built.
          </motion.p>
          <p className="mt-5">
            <Link href="/eos#benchmarks" className={textLink}>
              See the test results <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
          </div>
          <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.12 }} className="tile relative min-h-[15rem] sm:min-h-[20rem] lg:min-h-[30rem]">
            <Image
              src="/assets/brand/hero-ml.webp"
              alt="Stacks of clear glass cubes of different heights, some topped with a red cube"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="tile-img object-cover object-[38%_100%]"
            />
          </motion.div>
          </div>

          <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
            {scaleCards.map((card, index) => (
              <motion.div
                key={card.unit}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="tile px-6 py-8 sm:px-9 sm:py-10 lg:px-8 xl:px-10"
              >
                <p className="font-display text-[clamp(3rem,4.6vw,4rem)] font-light leading-none tracking-[-0.04em] text-q-brand-ember lg:max-xl:min-h-[2em]">
                  {brand(card.value)} <span className="text-[0.5em] font-normal tracking-normal text-q-gray-500">{brand(card.unit)}</span>
                </p>
                <p className="mt-5 max-w-sm leading-relaxed text-q-gray-700">{brand(card.text)}</p>
              </motion.div>
            ))}
          </div>

          <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="mt-12 max-w-5xl border-t border-black/10 pt-6 text-xs leading-relaxed text-q-gray-500 lg:mt-16">
            {brand(basis)}
          </motion.p>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
