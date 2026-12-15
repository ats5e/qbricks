import { PlayCircle } from "lucide-react";
import { DataJourneyDiagram } from "@/components/diagrams/DataJourneyDiagram";
import { PosterVideo } from "@/components/resources/PosterVideo";
import { CardGrid, Compare, GainShareNote, PageHero, Section, Split, TextSection } from "@/components/sections/Blocks";
import { Reveal } from "@/components/ui/Reveal";
import { rich } from "@/components/ui/rich";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Why QBricks",
  description: "Why one platform is not enough, and how QBricks gets data from system of record to AI use case in hours.",
  path: "/why-qbricks",
  absolute: true,
});

export default function WhyQBricksPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "The category problem" }]}
        title="QBricks enables your organisation to scale A.I."
        sub="Streaming, governed data products for a fixed compute cost."
        image="/assets/brand/hero-why.webp"
      />

      <TextSection
        eyebrow="Why now"
        heading="From AI pilots to AI in production"
        layout="split"
        paragraphs={[
          "QBricks runs on [EOS](/eos/), a real-time SQL engine that ingests 1 TB of raw data every 50.6 seconds, runs a 22-query pipeline build in about 15 seconds and completes 99 analytical queries at 1 TB in 144 to 210 seconds, at a fraction of the cost of other data platforms. Local models coupled with an [agentic crew](/product/agents/agentic-crew/) enable queries at minimal token cost. [See the measured results](/product/compute-savings/). The platform is also open and works with formats such as Apache Iceberg and Delta, so teams can start with one workload and consolidate more over time, without lock-in.",
          "As AI moves from pilots into production, the data layer and compute costs are becoming one of the biggest constraints on what enterprises can actually deploy. QBricks enables AI at scale.",
        ]}
        wide
      />

      <CardGrid
        eyebrow="Why agentic AI projects are cancelled"
        heading="Three reasons projects fail. Three answers."
        variant="ruled"
        intro="Gartner predicts that more than 40% of agentic AI projects will be cancelled by the end of 2027, and names three reasons. QBricks is built to answer each one."
        items={[
          { tag: "01", title: "Escalating costs", text: "QBricks removes up to 90% of compute costs*. One capped compute line. EOS does not use Spark, so the bill does not grow with every workload.", href: "/product/compute-savings" },
          { tag: "02", title: "Unclear business value", text: "Start with the use case that is costing your organisation the most, and see the outcome.", href: "/solutions" },
          { tag: "03", title: "Inadequate risk controls", text: "Data governed at source under CLEAR. Contracted, local and auditable, with a person reviewing the actions you choose.", href: "/why-qbricks/clear" },
        ]}
        after={
          <div className="mt-12 lg:mt-16">
            <span className="mb-4 block w-10 border-t border-black/15" aria-hidden="true" />
            <p className="max-w-4xl text-sm leading-relaxed text-q-gray-600">
              {rich(
                "Source for the prediction and the three reasons: Gartner, press release, 25 June 2025, “Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027”. The QBricks answers are our own.",
              )}
            </p>
          </div>
        }
      />

      <DataJourneyDiagram variant="today" />
      <DataJourneyDiagram variant="qbricks" />

      <Compare
        tone="panel"
        heading="The black box vs. CLEAR"
        rows={[
          ["Pipeline logic buried in hand-built code", "Contracted: logic agreed, versioned and published"],
          ["Your data processed in someone else's cloud", "Local: your environment, your cloud, your models"],
          ["A compute bill that moves with every workload", "Efficient: capped compute, less the gain share"],
          ["Decisions nobody can explain afterwards", "Auditable: evidence, model version and approval on every decision"],
          ["Conclusions drawn from last night's load", "Real-time: a corrected record updates everything that depends on it"],
        ]}
        links={[{ label: "What CLEAR means", href: "/why-qbricks/clear" }]}
      />

      <Section id="ten-reasons">
        <Reveal className="grid-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4 inline-flex items-center gap-2">
              <PlayCircle className="h-4 w-4" />
              Watch
            </p>
            <h2 className="h-section">
              10 reasons why <QBricksText />
            </h2>
          </div>
          <p className="lede max-w-[42rem] lg:col-span-6 lg:col-start-7 lg:pb-1.5">
            See how <QBricksText /> turns governed data into an AI-ready foundation, no hand-built pipelines, no runaway compute, delivered in open, portable formats.
          </p>
        </Reveal>
        <div className="mt-10 lg:mt-14">
          <div className="aspect-video overflow-hidden rounded-[1.5rem] bg-q-panel ring-1 ring-black/[0.06] lg:rounded-[1.75rem]">
            <PosterVideo
              playerSrc="https://player.mux.com/oDXZTXbzTpzcA28orBxyGhTJxouFBatpFta3nl023aYs?metadata-video-title=QBricks+Ten+Reasons+Why&video-title=QBricks+Ten+Reasons+Why"
              posterAlt="10 reasons why QBricks video cover"
              posterSrc="/assets/brand/poster-10-reasons.webp"
              videoTitle="10 reasons why QBricks"
            />
          </div>
        </div>
      </Section>

      <Split
        eyebrow="Compute"
        heading="Take back control."
        lede="Capped* cloud compute. Major AI acceleration."
        body="Cloud data platforms meter every cluster, credit and capacity unit, billing for your compute usage whether queries are running or not. QBricks does things differently, delivering blazing fast compute speed with a fixed overhead."
        links={[
          { label: "Compute savings", href: "/product/compute-savings" },
          { label: "Less compute, less carbon", href: "/sustainability" },
        ]}
      />

      <GainShareNote />

      <ClosingCta heading={"Ready to fix your data foundation?"} primary={{ label: "Request a demo", href: "/contact" }} />
    </main>
  );
}
