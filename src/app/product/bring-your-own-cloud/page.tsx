import { Footnote, PageHero, Split } from "@/components/sections/Blocks";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ChapterBand, ChapterFeature, ChapterPair } from "@/app/product/_components/Chapters";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Bring your own cloud",
  description:
    "QBricks deploys into the cloud your organisation already runs. Your data stays in your environment and you choose what is processed within QBricks.",
  path: "/product/bring-your-own-cloud",
});

export default function BringYourOwnCloudPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "Product", href: "/product" }, { label: "Bring your own cloud" }]}
        title="Keep control of your data in your organisation's infrastructure."
        titleClass="!text-[clamp(2.125rem,4.7vw,4.5rem)] !leading-[1]"
        sub="QBricks deploys into the cloud your organisation already runs. Data stays in your environment and infrastructure, your teams can keep the analytics tools they use today, and you decide which work is processed within QBricks. Don't want to use the cloud? The SQL engine is so efficient, large jobs can be run on premise, on desktop, even laptops."
        image="/assets/brand/hero-integrations.webp"
      />

      {/* 01 and 02 are short: one ruled pair. 03 is the page's band. 05 gives the picture the larger share. */}
      <ChapterPair
        items={[
          {
            eyebrow: "01 · Ownership",
            heading: "Your data never leaves your environment",
            lede: "Data remains on your systems.",
            body: "Each record is checked and formatted against an [ODCS data contract](/solutions/) standard at ingestion and published as a data product in open formats (Delta, Iceberg, Parquet) in your own storage. No copy of your data is made and held on a third party's infrastructure, no egress and there is nothing additional to secure.",
          },
          {
            eyebrow: "02 · Continuity",
            heading: "Your teams keep the tools they know",
            lede: "Existing systems can remain in place.",
            body: "Analysts and engineers can keep working in BigQuery, Databricks, Microsoft Fabric or Snowflake. QBricks connects to those platforms and to on-premise databases, and publishes governed data products back to them. See [Integrations](/integrations/).",
          },
        ]}
      />
      <ChapterBand
        eyebrow="03 · A Databricks example"
        heading="Query and work with Unity Catalog tables and data in one place"
        lede="The table stays where it is, in the catalogue you already built."
        body="In the case of Databricks, QBricks can discover tables in Unity Catalog, connect to them and query their underlying Delta datasets and tables, displaying them as part of a Catalogue of Catalogues. It remains the source of truth, and the query runs faster and cheaper on [EOS](/eos/). Once the pipeline jobs have been completed, the data can be passed back to Unity Catalog, or accessed via our Python SDK. Do the same with Snowflake, BigQuery, AWS Glue and others."
      />
      <Split
        divider="none"
        eyebrow="04 · You choose what moves"
        heading="Move the expensive work first"
        lede="Each workload you move runs on EOS, with compute capped*."
        body="Assess which workloads are costing the most to run and realise cost savings from day 1. Over time migrate all the workloads and jobs to realise maximum savings and to enable your A.I. ready data to be used across the organisation. See the [benchmarks](/eos/#benchmarks) and the [measured results](/product/compute-savings/)."
      />
      <ChapterFeature
        image="/assets/brand/hero-about.webp"
        imagePosition="50% 100%"
        aspect="aspect-[15/8]"
        eyebrow="05 · Your controls"
        heading="Deployed inside your infrastructure. No data leaves your organisation."
        lede="Aligned with the organisation's current policies. Full online audit trail."
        body="QBricks installs into your own cloud account and inherits the identity, network and encryption policies you already enforce. Your security team reviews one deployment, in an environment they already operate."
      />

      <Footnote>* Less the gain share.</Footnote>

      <ClosingCta
        heading="See QBricks in your own cloud"
        primary={{ label: "Evaluate your workload", href: "/contact" }}
        secondary={{ label: "Explore EOS", href: "/eos" }}
      />
    </main>
  );
}
