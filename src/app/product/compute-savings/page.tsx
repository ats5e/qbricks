import { CardGrid, PageHero, Statement, Table } from "@/components/sections/Blocks";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Compute savings",
  description: "Measured EOS ingestion, pipeline and query results, and what capped compute means for the budget holder.",
  path: "/product/compute-savings",
});

export default function ComputeSavingsPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "Product", href: "/product" }, { label: "Compute savings" }]}
        title="1 TB ingested every 50.6 seconds"
        sub="Measured on a timed ingestion run. Data is then updated in near real time using materialised views, resulting in streaming data sets (CSV/JSON). QBricks removes up to 90% of compute costs*. Use the workload calculator to see the cost impact."
        buttons={{
          primary: { label: "Open the cost calculator", href: "/resources/cost-calculator" },
          secondary: { label: "Explore the benchmarks", href: "/eos#benchmarks" },
        }}
        image="/assets/brand/eos-bar.webp"
        imagePosition="50% 48%"
      />

      <CardGrid
        eyebrow="Measured results"
        heading="Three workloads, three separate runs"
        variant="ruled"
        intro="Initial benchmarks reveal market-leading ingestion, pipelining and query speeds, all without the cost of Spark processing."
        items={[
          { tag: "01 · Ingestion", value: "50.6 seconds per TB", text: "Nine workers plus a coordinator ingested 12.082 TB of raw CSV in 610.795 seconds. Including source checks and validation, the full run took 723.878 seconds." },
          { tag: "02 · Pipeline builds", value: "About 15 seconds", text: "The 22-query TPC-H-derived suite at SF100 on a single node. The best recorded run took 14.790 seconds, and a five-round series had a median of 15.852 seconds." },
          { tag: "03 · Query", value: "144 to 210 seconds", text: "99 analytical queries at 1 TB on three workers plus a coordinator. Four complete passes took 209.54, 159.51, 148.86 and 144.11 seconds, after a warm-up. All 396 executions completed, with zero errors." },
        ]}
        after={<Statement text="From system of record to query in minutes, at a fraction of the cost." />}
      />

      <Table
        eyebrow="One engine, bank-wide"
        heading="Where the bill comes from, and what changes"
        head={["Stage", "What usually drives the bill", "What QBricks does", "Evidence"]}
        rows={[
          ["Ingestion", "Cluster hours/days to land and convert raw files", "Fast ingestion and then streams data with materialised views", "1 TB of CSV every 50.6 seconds (nine workers plus a coordinator, 12.082 TB run)"],
          ["Pipeline builds", "Extensive pipeline engineering, re-run, checked and amended in full every night", "Generates pipelines from data contracts and updates them incrementally", "About 15 seconds for the 22-query TPC-H-derived suite at SF100 (single node)"],
          ["Query", "Warehouses and Spark jobs sized for peak load. Meter is always running", "A non-Spark engine that removes up to 90% of compute costs*", "99 analytical queries at 1 TB in 144 to 210 seconds per pass (three workers plus a coordinator)"],
          ["Agents", "Spark-based agents, training on data from your organisation, whilst charging the organisation costly tokens for interrogating its own data", "Agents on your data, running local models, with minimal token costs", "Natural language queries run on local models (such as Qwen) on a 16 GB laptop"],
        ]}
      />

      <CardGrid
        heading="What changes for the budget holder"
        cols={4}
        tone="panel"
        items={[
          { tag: "01", title: "One forecasted compute line", text: "Unlimited usage, no need for FinOps. In place of a bill that constantly grows, uncontrolled, with every workload." },
          { tag: "02", title: "You choose what moves and when", text: "QBricks routes each workload to EOS or leaves it on the lakehouse. Start with the work that costs most to run." },
          { tag: "03", title: "A hedge against rising compute prices", text: "AI demand is pushing the cost of compute up. The less of it you need, the less exposed your organisation and the more you can scale." },
          { tag: "04", title: "We share in the savings. No cure, no pay.", text: "QBricks is priced as a gain share. We share in the savings. If your compute bill does not fall, you do not pay." },
        ]}
        after={
          <div className="mt-12 max-w-4xl space-y-3 text-sm leading-relaxed text-q-gray-600 lg:mt-16">
            <span className="mb-4 block w-10 border-t border-black/15" aria-hidden="true" />
            <p>
              Benchmark results are unaudited and are not comparable to published TPC results. Query timings sum client-observed query times. Seven of the 99 queries returned row counts that differ from published reference counts, so independent correctness validation of that run is still open.
            </p>
            <p>* Less a gain share percentage.</p>
          </div>
        }
      />

      <ClosingCta
        heading="Put a number on your own workload"
        primary={{ label: "Open the cost calculator", href: "/resources/cost-calculator" }}
        secondary={{ label: "Explore the benchmarks", href: "/eos#benchmarks" }}
      />
    </main>
  );
}
