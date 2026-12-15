import { PageHero, Split } from "@/components/sections/Blocks";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ChapterBand, ChapterFeature } from "@/app/product/_components/Chapters";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Bring your own model",
  description: "Train your own models outside the platform on governed, versioned data sets, accessed through the QBricks Python SDK.",
  path: "/product/bring-your-own-model",
});

export default function BringYourOwnModelPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "Product", href: "/product" }, { label: "Bring your own model" }]}
        title="Train your proprietary models outside the platform. Access data sets via the QBricks Python SDK."
        titleClass="!text-[clamp(2.125rem,4.7vw,4.5rem)] !leading-[1]"
        sub="Support your experienced data scientists with agents that prepare and build data sets in advance."
        image="/assets/brand/hero-ml.webp"
      />

      <Split
        eyebrow="01 · Development"
        heading="Start with the data set, not a data request"
        lede="No more waiting for pipelines to be built and technology teams to provide the data."
        body="Build governed, versioned feature data sets in QBricks and pull them into your own environment through the Python SDK. Keep the frameworks and tools you already work with."
        links={[{ label: "Streaming data", href: "/product/streaming-data" }]}
      />
      <Split
        eyebrow="02 · Training"
        heading="Train your model in your environment, on inputs you can trust"
        lede="Your model, your weights and your code stay yours."
        body="Every input has been checked against its data contract and can be traced to source, so training time goes on the model and not on cleaning data. QBricks does not train on your data and does not send it to a third party."
      />
      <ChapterBand
        eyebrow="03 · Validation"
        heading="Reproduce any result on the data as it stood"
        lede="Point-in-time features for back-testing and challenger models."
        body="Query the features as they stood on a given date and rerun the model against them. Run a challenger and the approved model on the same inputs, so a difference in outcome comes from the model and not from the data. The evidence is there for model risk, internal audit or a supervisor."
      />
      <Split
        divider="none"
        eyebrow="04 · Deployment"
        heading="Score on current data, not last night's batch"
        lede="Your model reads streaming data products."
        body="When a record changes, the features your model reads change with it, in near real time. Predictions can be written back as governed data products, ready for the teams and agents that use them."
        links={[{ label: "Streaming data", href: "/product/streaming-data" }]}
      />
      <ChapterFeature
        image="/assets/brand/section-features.webp"
        imagePosition="85% 50%"
        eyebrow="05 · Model governance"
        heading="Trace a prediction back to the records behind it"
        lede="Answer model risk without rebuilding the pipeline by hand."
        body="Each prediction carries the contracts, the lineage and the version of the data that went into it, so you can explain a result when you are asked to."
      />

      <ClosingCta
        heading="Bring a model and see it run on governed data"
        primary={{ label: "Request a demo", href: "/contact" }}
        secondary={{ label: "Explore the platform", href: "/product" }}
      />
    </main>
  );
}
