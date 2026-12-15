"use client";

import { motion } from "framer-motion";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { ClosingCta } from "@/components/sections/ClosingCta";

// Words as on the live site; look follows the Dec 2026 redesign.

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-90px" },
  // Lets the no-script and print rules (layout.tsx, globals.css) show these blocks without the animation.
  "data-fade": "",
} as const;

const headlineStats = [
  { value: "−88", unit: "%", label: "Energy per year, same pipeline" },
  { value: "9", unit: "×", label: "Smaller provisioned compute" },
  { value: "40", unit: "%", label: "Of the data-centre estate is pipeline compute (our working assumption), the layer QBricks addresses" },
  { value: "−96", unit: "%", label: "Annual platform cost, same workload" },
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
    value: "10–42",
    unit: "GW",
    text: "Off the 2030 global demand curve, depending on adoption, up to a fifth of forecast capacity.",
  },
  {
    value: "420",
    unit: "sites",
    text: "100 MW data centres that never need to be built in the full-potential case, 105 even in a cautious forecast.",
  },
  {
    value: "~115",
    unit: "Mt CO₂",
    text: "Avoided per year in that case, more than Belgium’s annual emissions, plus ~260 TWh of electricity and ~130 bn litres of cooling water.",
  },
];

const basis =
  "Basis: Infinium QBricks impact model, Aug 2026, modelled scenarios, not predictions. Worked example: illustrative energy model, provisioned capacity × 8,760 h; QBricks on Azure D32als_v6, ~7.5 W/vCPU incl. server overhead, PUE 1.2; warehouse ≈ 560 slots (~0.5 vCPU-eq/slot), PUE 1.1; grid average 0.37 kg CO₂/kWh. Pipeline share of estate: working assumption 40%, stress-tested at 20–30%; internal estimate, not externally sourced. Cost savings are subject to the QBricks gain share, not shown here.";

export function Sustainability() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5 pb-16 page-hero lg:pb-24">
        {/* The hero uses the CSS entrance (hero-in), so its text is in the page without JavaScript. */}
        <div className="container-x hero-in relative z-10 text-center">
          <p className="eyebrow mb-5">Sustainability</p>

          <h1 className="h-display mx-auto max-w-4xl">
            Less Compute. Less <span className="text-q-brand-ember">Carbon</span>.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:text-xl">
            Energy is watts times hours. <QBricksText /> shrinks both, the same workload on one small node instead of an over-provisioned cluster, with the memory footprint to match. The cheapest megawatt is the one you never need.
          </p>

          <p className="mt-9 font-display text-[clamp(1.15rem,2vw,1.4rem)] font-medium tracking-tight text-q-ink">
            Emissions the grid never sees
          </p>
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
        </div>
      </section>

      {/* Worked example */}
      <section className="section-y-sm relative overflow-hidden border-b border-black/5 bg-white">
        <div className="container-x relative z-10">
          <motion.p {...fadeUp} className="eyebrow mb-3">Worked example</motion.p>
          <motion.h2 {...fadeUp} transition={{ duration: 0.7 }} className="h-section">
            One pipeline, restated as a carbon overview
          </motion.h2>
          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700">
            A bank’s FCRM pipeline, 3 runs a day, 1,095 runs a year, on a single <QBricksText /> node versus a provisioned cloud warehouse.
          </motion.p>

          {/* The comparison as a plain table on hairlines: quiet column labels, the delta as the figure. */}
          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.12 }} className="mt-12 hidden overflow-x-auto md:block lg:mt-16" tabIndex={0} role="region" aria-label="Annual energy, cost and emissions comparison">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/10">
                  <th className="py-4 pr-6 text-sm font-semibold text-q-gray-600">Dimension</th>
                  <th className="px-6 py-4 text-sm font-semibold text-q-brand-deep"><QBricksText /> · single node</th>
                  <th className="px-6 py-4 text-sm font-semibold text-q-gray-600">Cloud warehouse, on-demand</th>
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
                    <dt className="text-sm font-semibold text-q-brand-deep"><QBricksText /> · single node</dt>
                    <dd className="mt-0.5 text-q-ink">{brand(row.qbricks)}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-q-gray-600">Cloud warehouse, on-demand</dt>
                    <dd className="mt-0.5 text-q-gray-600">{brand(row.warehouse)}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </motion.div>

          <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.16 }} className="mt-8 max-w-4xl leading-relaxed text-q-gray-700">
            6.6 tCO₂e a year is roughly 1.4 passenger cars, for <em className="font-semibold not-italic text-q-ink">one</em> pipeline. A typical tier-2 bank runs ~300 of them: ~5.3 GWh and ~2,000 tCO₂e avoided every year.
          </motion.p>
        </div>
      </section>

      {/* The quiet 40% */}
      <section className="section-y-sm relative overflow-hidden bg-white">
        <div className="container-x relative z-10">
          <motion.h2 {...fadeUp} className="h-section">
            The quiet 40% of the data centre
          </motion.h2>
          <motion.p {...fadeUp} transition={{ duration: 0.7, delay: 0.08 }} className="mt-6 text-lg leading-relaxed text-q-gray-700">
            Data preparation and pipelines, ETL, Spark clusters, orchestration, warehouse transforms, account for roughly 40% of today’s data-centre compute estate. That is our impact model’s working assumption, not an external figure, and we stress-test it at 20 to 30%. <QBricksText /> removes up to 85% of that layer’s compute for every workload that migrates. At scale, that is capacity that never has to be built.
          </motion.p>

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

      <ClosingCta
        heading={"Cut the compute. Cut the\u00a0carbon."}
        line="We will model your own pipeline estate, the energy, the emissions and the platform cost, on one right-sized node."
        primary={{ label: "Request a demo", href: "/contact" }}
        secondary={{ label: "Meet EOS, the engine behind it", href: "/eos" }}
      />
    </main>
  );
}
