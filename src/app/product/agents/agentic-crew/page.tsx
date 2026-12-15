import { CardGrid, PageHero, Split, Steps } from "@/components/sections/Blocks";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { rich } from "@/components/ui/rich";
import { ChapterPair } from "@/app/product/_components/Chapters";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Agentic Crew",
  description:
    "The QBricks Agentic Crew, led by Stanley: agentic specialists for data management, data science and free text queries, on your data.",
  path: "/product/agents/agentic-crew",
});

/** Line drawing for step 1: a person, a red question mark, a person. */
function SamePersonIcon() {
  const person = (x: number) => (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx={x} cy="14" r="7" />
      <path d={`M${x - 13} 42c0-8 6-14 13-14s13 6 13 14`} />
    </g>
  );
  return (
    <svg viewBox="0 0 140 48" className="h-12 w-auto text-q-ink" aria-hidden="true">
      {person(20)}
      <text x="70" y="34" textAnchor="middle" fontSize="30" fontWeight="600" fill="#ff3a26">
        ?
      </text>
      {person(120)}
    </svg>
  );
}

export default function AgenticCrewPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "Product", href: "/product" }, { label: "Agents", href: "/product/agents" }, { label: "Agentic Crew" }]}
        title="An agentic crew that sits on your data."
        sub="A team of agentic specialists, led by Stanley, working on data management, enabling data access for data science teams and providing agentic responses to free text queries."
        image="/assets/brand/hero-agents.webp"
        highlight={{ title: "Agentic Analytics As A Service", text: "Accelerate your data science teams with data sets prepared by a team of agents." }}
      />

      <CardGrid
        heading="The agentic specialists you get"
        intro="Agents available (as an option) out of the box. No data leaves your organisation. Token costs remain local (and low)."
        items={[
          { tag: "01", title: "Data Management", bullets: ["Data ingestion", "Data contracts (QStudio)", "Data insights: observability & ontologies", "Data products"] },
          { tag: "02", title: "Data Science", bullets: ["SDK", "Feature data sets", "[ML models](/product/ml-models/)", "[BYOM (Bring your own model)](/product/bring-your-own-model/)"] },
          { tag: "03", title: "Agentic Queries", bullets: ["Free text queries", "Local LLMs", "Low token costs", "Real insight and reports into your data"] },
        ]}
        after={
          <p className="lede mt-12 max-w-4xl lg:mt-16">
            {rich(
              "We understand that every organisation is different. The platform does not provide a set of hard-coded agentic workflows. Instead, a palette and agentic toolkit is offered, so a tailored end solution and workflows can be built for your organisation. Agents on rails. Specific to your business.",
            )}
          </p>
        }
      />

      <Split
        eyebrow="01 · Data Management"
        heading="From source system to governed data product"
        lede="The repetitive, specialist work of keeping data governed, so your people can focus on the decisions."
        body="The crew profiles new sources as they are ingested, drafts the ODCS (Open Data Contract Standard) data contracts and quality rules in QStudio that every record is checked against, and builds the pipelines from the agreed contracts. Observability and ontologies give your teams insight into each data product, with full data lineage."
        links={[
          { label: "Data governed at source", href: "/product" },
          { label: "CLEAR", href: "/why-qbricks/clear" },
        ]}
      />
      <Split
        eyebrow="02 · Data Science"
        heading="Data access for your data science teams"
        lede="No more waiting for pipelines to be built and technology teams to provide the data."
        body="Build governed, versioned feature data sets for model development, validation and testing, and access them via the Python SDK. Use ML models out of the box, or bring your own model."
        links={[
          { label: "ML Models", href: "/product/ml-models" },
          { label: "Bring your own model", href: "/product/bring-your-own-model" },
          { label: "Streaming data", href: "/product/streaming-data" },
        ]}
      />

      <Steps
        eyebrow="03 · Agentic Queries"
        heading="Stanley and the agentic crew. Here to support."
        intro="Ask the agentic crew in natural language, get the answer you need."
        steps={[
          { title: "The question", text: "Are these two customer records the same person?", icon: <SamePersonIcon /> },
          { title: "The evidence retrieved", text: "The crew pulls the data and the details that support it from governed client records that have been entity resolved (in this case by Quantexa)." },
          { title: "The proposed action", text: "Treat as the same person, record as a related party, or send to a reviewer because the case is ambiguous." },
          { title: "The reviewer's decision", text: "The reviewer approves or changes the proposal. The decision is recorded with the evidence the agent identified at the time." },
        ]}
        footnote="Illustrative example. Entity resolution and graph generation are provided by Quantexa."
      />

      <Split
        divider="none"
        eyebrow="Agentic Queries · Local LLMs"
        heading="Run agents on your own models without expensive token fees"
        lede="Prompts, metadata and results stay in your environment."
        body="The crew can run on a local LLM inside your organisation's perimeter, with low per-token provider fees. No need to keep paying when querying your own data."
      />
      <ChapterPair
        items={[
          {
            eyebrow: "Across all three · You set the autonomy",
            heading: "Choose what needs review and what can run unattended",
            lede: "Stay in control at each step of the journey.",
            body: "You choose which actions require review, assessed by a human, and which verified actions may run unattended. Tighten the policy for a new process and relax it as confidence grows in the results.",
          },
          {
            eyebrow: "Across all three · Decision history",
            heading: "Dive into any decision and see the data that was used",
            lede: "Every agent action is tracked.",
            body: "Risk, Compliance and Audit can review a decision and see the evidence, the version of the data set, the model version and the approval behind it. This is the Auditable pillar of [CLEAR](/why-qbricks/clear/).",
          },
        ]}
      />

      <ClosingCta
        heading="Meet the QCrew and see them in action."
        primary={{ label: "Request a demo", href: "/contact" }}
        secondary={{ label: "Agents on QBricks", href: "/product/agents" }}
      />
    </main>
  );
}
