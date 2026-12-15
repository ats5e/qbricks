import { Compare, PageHero, Split, Statement } from "@/components/sections/Blocks";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ChapterBand, ChapterFeature, ChapterPair } from "@/app/product/_components/Chapters";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Streaming data",
  description: "Every QBricks data product is a managed, incremental view, so ingestion becomes streaming.",
  path: "/product/streaming-data",
});

export default function StreamingDataPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "Product", href: "/product" }, { label: "Streaming data" }]}
        title="Change the way your organisation works with data. Streaming, governed, data sets at scale"
        titleClass="!text-[clamp(2.125rem,4.7vw,4.5rem)] !leading-[1]"
        image="/assets/brand/hero-data-products.webp"
        banner={{
          items: [
            { title: "Stream external data sets", text: "Stream large external data sets such as Moody's, S&P, Dun & Bradstreet. Make use of the complete data set, rather than a sub-set." },
            { title: "Governed data sets", text: "Build your own governed, versioned data sets for feature engineering, model development and testing." },
            { title: "Query live data", text: "Enable agents to query live data sets, air-gapped from production data. All on an organisation's infrastructure." },
          ],
        }}
      />

      <Split
        eyebrow="01 · Data science"
        heading="Engineer features on live, governed data"
        lede="No extracts, and no waiting for the next batch."
        body="A data scientist defines a feature set once, as a managed view. Because every data product is a managed, incremental view, ingestion becomes streaming: [EOS](/eos/) keeps each feature current as source records change, so a feature for a credit or fraud model reflects the latest payment, limit or exposure. Each feature carries its data contract, quality score and lineage."
        links={[{ label: "ML Models", href: "/product/ml-models" }]}
      />
      <ChapterBand
        eyebrow="02 · Data modelling"
        heading="Develop models on the complete data set, not a sample"
        lede="Governed, versioned data sets for model development."
        body="Build governed, versioned data sets from internal and external sources and develop on the full history, rather than a sub-set. Incremental views process only what changed, so a larger data set does not mean rebuilding it in full every night."
      />
      <ChapterPair
        divider="none"
        items={[
          {
            eyebrow: "03 · Model validation",
            heading: "Reproduce exactly what the model saw",
            lede: "Point-in-time replay for the validation team.",
            body: "An analyst can query the features as they stood on a given date and rerun the model against them. Yesterday's position is not overwritten, so a result can be reproduced and evidenced for model risk, internal audit or a supervisor.",
          },
          {
            eyebrow: "04 · Model testing",
            heading: "Develop and test alternative data sets",
            lede: "Significantly accelerate model development and validation.",
            body: "Run and re-run data sets at scale. No more waiting for pipelines to be built and technology teams to provide the data. Access streaming data sets via the Python SDK.",
            links: [{ label: "Bring your own model", href: "/product/bring-your-own-model" }],
          },
        ]}
      />
      <ChapterFeature
        image="/assets/brand/resources/wp-realtime-regulation.webp"
        imagePosition="50% 100%"
        aspect="aspect-[15/8]"
        eyebrow="05 · Scoring in production"
        heading="Support new regulatory requirements, such as AMLR"
        lede="Changes are reflected in near real time, without the need to run batches."
        body="When a payment is reversed or a source record is corrected, each view that depends on it is updated. A perpetual KYC profile or a fraud score reflects the latest event, with no overnight scoring run."
        after={<Statement text="Streaming data as a service for data science, model validation, testing and real-time regulatory challenges." />}
      />

      <Compare
        tone="panel"
        heading="Batch pipelines and incremental views"
        rows={[
          ["Data hours to days/months old", "Updated as changes are made"],
          ["A correction waits for the next full run", "A correction updates in near real time"],
          ["Yesterday's position is overwritten", "Yesterday's position can be reproduced"],
          ["Batch jobs plus a separate streaming platform", "One engine, that your data sits on"],
          ["Governance checked after load", "Governance checked on arrival"],
        ]}
      />

      <ClosingCta
        heading="Contact us to see QBricks in action on your data."
        primary={{ label: "Evaluate your workload", href: "/contact" }}
        secondary={{ label: "Explore the benchmarks", href: "/eos#benchmarks" }}
      />
    </main>
  );
}
