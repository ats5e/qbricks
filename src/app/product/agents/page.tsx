import { CardGrid, PageHero, QuotePanel, Split, TextSection } from "@/components/sections/Blocks";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Agents on governed data",
  description: "Agents on governed data: the QBricks Agentic Crew, or the agentic platforms you already use.",
  path: "/product/agents",
});

const GARTNER = {
  label: "Gartner, press release, 25 June 2025",
  href: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
};

export default function AgentsPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "Product", href: "/product" }, { label: "Agents" }]}
        title="Agents that work on governed data"
        sub="Put the QBricks Agentic Crew to work, or connect your governed data to the agentic platforms you already use. A non-SaaS solution that does not train agents or models on your data. Unlike other data platforms, no data will leave your organisation and no data is used to train third-party solutions."
        image="/assets/brand/hero-agents.webp"
        banner={{
          items: [
            { title: "Local LLMs", text: "Run on models inside your organisation's infrastructure. No model is trained on client or internal data." },
            { title: "Local agents", text: "Agents sit on your organisation's data, within your organisation's infrastructure." },
            { title: "Minimal token costs", text: "Agents query your data on local models, so token costs stay minimal." },
          ],
        }}
      />

      <TextSection
        layout="lead"
        paragraphs={[
          "Agents and their responses are only as trustworthy as the data they act on. An agent that reads an unchecked table or skips a control represents a liability and a risk, not a productivity gain. QBricks gives agents a governed foundation, within an organisation's infrastructure. Agents work on curated, versioned data sets with ODCS data contracts, quality scores and lineage on every dataset they touch, and a human in the loop wherever a decision matters.",
        ]}
        wide
      />

      <QuotePanel
        large="“Mostly driven by hype and are often misapplied.”"
        support="That is how Anushree Verma, Senior Director Analyst at Gartner, describes most agentic AI projects today, which she says are early stage experiments or proofs of concept. Gartner estimates that only about 130 of the thousands of vendors claiming agentic AI are real, a practice it calls “agent washing”."
        source={GARTNER}
      />

      <CardGrid
        eyebrow="Where agentic AI is heading"
        heading="By 2028, agents will be part of everyday work"
        intro="Gartner's forecast for 2028. The agents that last will be the ones working on governed data."
        cols={2}
        variant="ruled"
        layout="split"
        items={[
          { value: "15%", title: "Day-to-day work decisions", text: "At least 15% of day-to-day work decisions will be made autonomously through agentic AI by 2028, up from 0% in 2024." },
          { value: "33%", title: "Enterprise software applications", text: "33% of enterprise software applications will include agentic AI by 2028, up from less than 1% in 2024." },
        ]}
        after={
          <div className="mt-12 lg:mt-16">
            <span className="mb-4 block w-10 border-t border-black/15" aria-hidden="true" />
            <p className="max-w-4xl text-sm leading-relaxed text-q-gray-600">
              Source for both figures: Gartner, press release, 25 June 2025, “Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027”.
            </p>
          </div>
        }
      />

      <Split
        id="crew"
        eyebrow="01 · The Agentic Crew, led by Stanley"
        heading="Meet Stanley, and the crew that runs your data governance"
        lede="A team of AI agents that does the repetitive, specialist work of keeping data governed, so your people can focus on the decisions."
        body="Governing data at a bank or insurer takes an army: analysts profiling sources, engineers building pipelines, data stewards writing rules, compliance teams mapping regulation. QBricks gives you a crew of agents that does much of that work from day one. Stanley leads the crew, assigning work, checking results and bringing your team in when a human decision is needed."
        links={[{ label: "Meet the Agentic Crew", href: "/product/agents/agentic-crew" }]}
      />

      <Split
        id="connect"
        eyebrow="02 · Connect your agent platform"
        heading="Governed data for every agent you run"
        lede="Governed data for agentic use."
        body="Many institutions are deploying agents on dedicated agentic platforms, such as Wonderful. Those agents are only as good as the data supporting them, and their answers will cost you tokens. When an agent provides a response, that answer needs to come from data your institution can stand behind. QBricks is the governed layer between your systems of record and the agents that support your organisation."
      />

      <ClosingCta heading="See QBricks on your own data. Contact us for a demonstration." primary={{ label: "Request a demo", href: "/contact" }} />
    </main>
  );
}
