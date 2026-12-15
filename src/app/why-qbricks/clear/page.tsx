import { CardGrid, Compare, GainShareNote, LetterList, PageHero, Steps } from "@/components/sections/Blocks";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "CLEAR",
  description: "CLEAR data, powered by EOS: Contracted, Local, Efficient, Auditable, Real-time.",
  path: "/why-qbricks/clear",
});

export default function ClearPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "Why QBricks", href: "/why-qbricks" }, { label: "CLEAR" }]}
        title="A governed, secure, sovereign Data Platform for your organisation, powered by a world-leading SQL engine."
        titleClass="!text-[clamp(2.125rem,4.7vw,4.5rem)] !leading-[1]"
        sub="Open any decision and see the evidence, the model version and the approval behind it. CLEAR is the QBricks answer to the black box: five commitments that apply to every pipeline, data product and agent."
        image="/assets/brand/hero-why.webp"
      />

      <LetterList
        eyebrow="The five pillars of CLEAR"
        heading="What you get with every QBricks deployment"
        rows={[
          {
            letter: "C",
            word: "Contracted",
            heading: "Fix a failed record without losing its history",
            text: "Every pipeline starts from an [ODCS data contract](/solutions/), so the logic is agreed, versioned and published before any data moves. When a record fails a rule, a steward can inspect it, correct it and release it with its history intact.",
          },
          {
            letter: "L",
            word: "Local",
            heading: "Sovereign by design",
            text: "QBricks runs in your own environment on [EOS](/eos/), with no data egress, in your own cloud and with your own models.",
            links: [
              { label: "Bring your own cloud", href: "/product/bring-your-own-cloud" },
              { label: "Bring your own model", href: "/product/bring-your-own-model" },
            ],
          },
          {
            letter: "E",
            word: "Efficient",
            heading: "Capped compute, less a gain share",
            text: "EOS cuts unnecessary decoding, data movement and join processing, so QBricks removes up to 90% of compute costs* on the work you move to it.",
            links: [{ label: "Compute savings", href: "/product/compute-savings" }],
          },
          {
            letter: "A",
            word: "Auditable",
            heading: "Open a decision and see what is behind it",
            text: "Open a decision and see the evidence, model version and approval behind it. Lineage shows where each number came from, and every transformation, agent action and exception is tracked.",
            links: [{ label: "Agentic Crew", href: "/product/agents/agentic-crew" }],
          },
          {
            letter: "R",
            word: "Real-time",
            heading: "Always working on current data",
            text: "Managed views turn ingestion into streaming, so data products, models and agents work on current data. When a source record is corrected, every figure that depends on it is updated.",
            links: [
              { label: "Streaming data", href: "/product/streaming-data" },
              { label: "ML Models", href: "/product/ml-models" },
            ],
          },
        ]}
      />

      <CardGrid
        eyebrow="EOS"
        heading="One engine, bank-wide"
        intro="EOS is the SQL engine behind QBricks. The same engine does the work at every stage, for every team, so there is one set of controls, one compute line and one place to look when a number is questioned. [Meet EOS](/eos/)."
        cols={4}
        variant="ruled"
        tone="panel"
        items={[
          { tag: "01 · Ingestion", title: "Data in", text: "EOS ingests from your source systems and checks each record against its data contract on arrival." },
          { tag: "02 · Data products", title: "Kept current", text: "EOS creates the data products and keeps them up to date through managed, incremental views." },
          { tag: "03 · Models", title: "Scored in place", text: "Built-in models and your own models read the same governed data products, with no copy to another platform." },
          { tag: "04 · Agents", title: "Answered in SQL", text: "The Agentic Crew and your own workflows query EOS for their evidence, under the same controls as your people." },
        ]}
      />

      <Steps
        tone="white"
        eyebrow="CLEAR in one case"
        heading="What happens when the evidence changes"
        intro="A financial-crime investigator is looking at two customer records that appear to match."
        steps={[
          { title: "The match is explained", text: "Quantexa entity resolution links the two records. QBricks shows which details support the match, so the investigator sees why." },
          { title: "Same person or related party", text: "Quantexa distinguishes a related party from the same person. QBricks sends an ambiguous case to a reviewer." },
          { title: "A source record is corrected", text: "The investigator can see which conclusion used that record, and what needs to be looked at again." },
          { title: "The decision stays on record", text: "What the agent saw at the time, and who approved the decision, remain available afterwards." },
        ]}
        footnote="Illustrative example. Entity resolution and graph generation are provided by Quantexa."
      />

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
      />

      <GainShareNote />

      <ClosingCta
        heading="See CLEAR data on your own workload"
        primary={{ label: "Evaluate your workload", href: "/contact" }}
        secondary={{ label: "Explore EOS", href: "/eos" }}
      />
    </main>
  );
}
