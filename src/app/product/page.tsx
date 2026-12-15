import { Agentic } from "@/components/interactive/Agentic";
import { MigrationGraphic, RoutingGraphic } from "@/components/interactive/flowGraphics";
import { CardGrid, Footnote, GainShareNote, PageHero, Section, Split, Steps, TextSection } from "@/components/sections/Blocks";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Product",
  description: "The QBricks platform: SQL execution and data management in one, governed at the source.",
  path: "/product",
});

const graphicFrame = "mt-8 rounded-[1.6rem] bg-q-panel p-2 sm:p-3";

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "The platform" }]}
        title="Data governed at source"
        sub="QBricks combines a high-performance SQL engine ([EOS](/eos/)) with the tools to manage, govern and provide enterprise-wide streaming AI ready data. It runs on cloud, or on premise, and compute costs are capped*, so scaling and cost uncertainty are removed."
        buttons={{ primary: { label: "Evaluate your workload", href: "/contact" } }}
      />

      <CardGrid
        id="explore"
        eyebrow="Explore the platform"
        heading="Nine things you get with QBricks"
        items={[
          { tag: "Data & Agentic Framework", title: "CLEAR", text: "Five commitments that apply to every pipeline, data product and agent.", href: "/why-qbricks/clear" },
          { tag: "Sovereign. EU designed and built", title: "Bring your own cloud", text: "Deployed inside your perimeter. Your data never leaves your environment.", href: "/product/bring-your-own-cloud" },
          { tag: "Capped compute", title: "Compute savings", text: "Removes up to 90% of compute costs*. Capped* compute that enables clarity on spend and allows for enterprise scalability.", href: "/product/compute-savings" },
          { tag: "Capped tokens", title: "Token savings", text: "Tuned local models run on premise with minimal token costs.", href: "/product/agents/agentic-crew" },
          { tag: "Streaming data", title: "Streaming data", text: "Managed, incremental views. Corrections flow through; yesterday can be replayed.", href: "/product/streaming-data" },
          { tag: "Ask in plain language", title: "Natural-language querying", text: "Ask your data a question in your own words. The answer comes from governed data products, with the lineage behind it.", href: "/product#natural-language-querying" },
          { tag: "Machine learning", title: "ML Models", text: "ML models, out of the box for your data science teams.", href: "/product/ml-models" },
          { tag: "Machine learning", title: "Bring your own model", text: "Extract versioned feature sets via an SDK for use with your own models.", href: "/product/bring-your-own-model" },
          { tag: "Agents", title: "Agentic Crew", text: "Stanley and a team of agentic specialists that keep your data governed.", href: "/product/agents/agentic-crew" },
        ]}
      />

      <TextSection
        eyebrow="What QBricks is"
        heading="A governed, secure Data Platform for your organisation, powered by a best in class SQL engine."
        paragraphs={[
          "QBricks is a streaming data-management platform that enforces governance at the point of ingestion, so the data landing in your lakehouse or database is already trusted, governed and AI ready.",
        ]}
        wide
      />

      <CardGrid
        items={[
          { title: "Streaming & incremental", text: "Real-time, change-focused updates underpinned by an Open Data Contract standard.", href: "/product/streaming-data" },
          { title: "Local compute", text: "Works with Databricks, Fabric, Snowflake or your own database via SQL push-down, with enterprise scale on your desktop or container app.", href: "/product/bring-your-own-cloud" },
          { title: "Governance enforced by contract", text: "Records are compared digitally to your governance framework." },
          { title: "Agentic metadata, human in the loop", text: "Agents improve metadata over time and stay isolated from the data lake.", href: "/product/agents/agentic-crew" },
          { title: "Knowledge graph & lineage", text: "See hierarchy, linkages and complex relationships, with ontologies and full data lineage. Drill into any data product to see the joins and tables behind it." },
          { title: "Auditable and secure", text: "Before-and-after files and auditable outputs. Apply your organisation's security standards.", href: "/why-qbricks/clear" },
        ]}
      />

      <Steps
        eyebrow="How it works"
        heading="Five steps from contract to audit trail"
        steps={[
          { title: "Ingest", text: "Ingest data from your organisation's lakehouse." },
          { title: "Create", text: "Build data contracts using QStudio, applying governance rules based on the ODCS (Open Data Contract Standard)." },
          { title: "Use", text: "Extract feature data sets via a Python SDK for use in modelling, testing and other use cases." },
          { title: "Automate", text: "Leverage the QCrew (agentic squad) to automate and accelerate the provision of data sets." },
          { title: "Audit", text: "Track every decision, exception and lineage event, end to end." },
        ]}
      />

      <Split
        id="natural-language-querying"
        eyebrow="Natural-language querying"
        heading="Ask your data a question in plain language. Then act on the answer"
        lede="Full natural-language querying, on contracted, streaming data products."
        body="A risk officer, an investigator or a finance lead asks a question in their own words. QBricks answers from governed data products, with the data contract, lineage and quality score behind every figure. The answer reflects the data as it stands now, and the same platform can hand the next step to the [Agentic Crew](/product/agents/agentic-crew/), with a reviewer in the loop."
        links={[
          { label: "Agentic Crew", href: "/product/agents/agentic-crew" },
          { label: "Streaming data", href: "/product/streaming-data" },
        ]}
      />

      <CardGrid
        heading="What every question gets"
        cols={4}
        items={[
          { tag: "Sovereign", title: "Asked and answered inside your perimeter", text: "The question, the data and the model stay in your own cloud. Nothing is sent to another vendor's platform.", href: "/product/bring-your-own-cloud" },
          { tag: "Low cost", title: "A fraction of the compute per answer", text: "Queries run on EOS, on a local model that needs few tokens.", href: "/product/compute-savings" },
          { tag: "Streaming data", title: "Answers on current data", text: "Data products are incrementally maintained views, so an answer is as fresh as the last change, not the last batch.", href: "/product/streaming-data" },
          { tag: "Your definitions", title: "Your terms, from your contracts", text: "Business terms are defined in your own ODCS data contracts, not in a vendor's reference dictionary.", href: "/why-qbricks/clear" },
        ]}
      />

      <CardGrid
        heading="The natural language questions your team can ask"
        items={[
          {
            title: "Financial crime and KYC",
            bullets: [
              "“Which customers had a change of beneficial owner this week and have not yet been re-reviewed?”",
              "“Which reviews were triggered by a sanctions change today?”",
              "“Which monitoring scenarios produce the most false positives, and what do those alerts have in common?”",
              "“Which cases have been open longest, and what evidence is still missing?”",
            ],
          },
          {
            title: "Onboarding and fraud",
            bullets: [
              "“Which onboarding files are waiting on a document, and for how long?”",
              "“Which customer profiles changed since their last review?”",
              "“Which accounts share an address, device or beneficiary with a confirmed fraud case?”",
              "“Which of today's flagged payments could the model not separate with confidence?”",
            ],
          },
          {
            title: "Customer data and credit risk",
            bullets: [
              "“Which customers appear under more than one record, and which details support the match?”",
              "“Which related parties does this customer have across our entities?”",
              "“Which commercial exposures were downgraded this quarter, and how concentrated are they by sector?”",
              "“Would this proposed facility keep the counterparty within its limit?”",
            ],
          },
        ]}
      />
      <Footnote>Illustrative questions. Business terms are answered from the definitions in your own data contracts.</Footnote>

      <Agentic />

      <Section>
        <div className="space-y-20">
          <div>
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div>
                <p className="eyebrow mb-3">Workload routing</p>
                <h2 className="h-sub">
                  Data lands in the lakehouse. <QBricksText /> runs the workload.
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-1">
                Your lakehouse stays the governed landing zone. <QBricksText /> routes each workload to the EOS engine on one right-sized node, then returns governed data products to the landing zone for downstream consumption and to data scientists through the Python SDK.
              </p>
            </div>
            <div className={graphicFrame}>
              <RoutingGraphic />
            </div>
          </div>
          <div>
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div>
                <p className="eyebrow mb-3">Database to lakehouse migration</p>
                <h2 className="h-sub">Tables become contract-enforced data products on the way across.</h2>
              </div>
              <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-1">
                Profile and ingest incrementally, generate the Open Data Contract Standard contract, validate with a human in the loop and publish in open formats. A migration that once took 12 to 18 months becomes a matter of hours to days.
              </p>
            </div>
            <div className={graphicFrame}>
              <MigrationGraphic />
            </div>
          </div>
        </div>
      </Section>

      <GainShareNote />

      <ClosingCta
        heading="See QBricks on your own workload."
        primary={{ label: "Request a demo", href: "/contact" }}
        secondary={{ label: "Explore use cases", href: "/solutions" }}
      />
    </main>
  );
}
