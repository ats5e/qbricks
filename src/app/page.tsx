import Image from "next/image";
import { Card, Compare, GainShareNote, LetterList, MediaSplit, PageHero, QuotePanel, Section, SectionHead } from "@/components/sections/Blocks";
import { Reveal } from "@/components/ui/Reveal";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ComputeMeter } from "@/components/sections/ComputeMeter";
import { HeroQ } from "@/components/interactive/HeroQ";
import { rich } from "@/components/ui/rich";
import { pageMeta } from "@/lib/seo";

// Title tag matches the H1 (David, open decision 2, 15 Dec 2026).
export const metadata = pageMeta({
  title: "QBricks | Significantly reduce compute. Scale A.I. across your organisation.",
  description: "Sovereign data platform with capped compute and streaming data, powered by the EOS SQL engine.",
  path: "/",
  absolute: true,
});

const GARTNER = {
  label: "Gartner, press release, 25 June 2025",
  href: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
};

// Real pixel sizes, so each logo reserves its own space before it loads.
const logos = [
  { name: "Databricks", src: "/assets/partners/Databricks-dark.png", w: 531, h: 87, cls: "h-6" },
  { name: "Microsoft Fabric", src: "/assets/partners/Fabric-dark.png", w: 546, h: 137, cls: "h-8" },
  { name: "Snowflake", src: "/assets/partners/Snowflake.png", w: 912, h: 212, cls: "h-7" },
  { name: "Cloudera", src: "/assets/partners/Cloudera_logo.webp", w: 5132, h: 626, cls: "h-4 sm:h-[18px]" },
  { name: "Oracle", src: "/assets/partners/Oracle.png", w: 3554, h: 734, cls: "h-5" },
  { name: "Alteryx", src: "/assets/partners/Alteryx.png", w: 449, h: 137, cls: "h-7" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      <PageHero
        title={"Significantly reduce compute.\nScale A.I. across your organisation."}
        titleClass="!text-[clamp(2.25rem,4.4vw,4.25rem)] !leading-[1.02]"
        visual={<HeroQ />}
        sub="QBricks combines a high-performance SQL engine ([EOS](/eos/)) with the tools to manage, govern and provide enterprise-wide streaming AI ready data. It runs on cloud, or on premise, and compute costs are capped*, so scaling and cost uncertainty are removed."
        buttons={{
          primary: { label: "Evaluate your workload", href: "/contact" },
          secondary: { label: "Explore the benchmarks", href: "/eos#benchmarks" },
        }}
        banner={{
          heading: "The enterprise data platform for the agentic AI era",
          items: [
            { title: "Sovereign data platform", text: "Your cloud, your models. Data never leaves the organisation. Designed and built in the EU.", href: "/product/bring-your-own-cloud" },
            { title: "Capped compute", text: "Up to 90% of compute costs removed*. One compute line, capped. No rising Spark costs at each step of the data journey.", href: "/product/compute-savings" },
            { title: "Streaming data", text: "Managed, incremental views enable streaming data products. Near real-time data, live insights.", href: "/product/streaming-data" },
          ],
        }}
      />

      <MediaSplit
        heading="No more data pipelines. No large teams of engineers."
        image="/assets/brand/poster-use-cases.webp"
        paragraphs={[
          "From Raw to Gold in seconds, underpinned by the ODCS (Open Data Contract Standard), with embedded governance and quality rules applied at the Lakehouse stage. Source, build, query and use in minutes.",
        ]}
      />

      <Section id="the-problem" tone="panel">
        <SectionHead heading={"Everyone is racing to deploy AI. The issue?\nThe cost of compute outweighs the benefits."} />
        <Reveal delay={0.1} className="mt-12 lg:mt-16">
          <ComputeMeter />
        </Reveal>
        <div className="grid-12 mt-16 gap-y-10 lg:mt-24 lg:items-center">
          <Reveal className="max-w-[42rem] space-y-5 text-lg leading-relaxed text-q-gray-700 lg:col-span-5">
            <p>{rich("To date, the answer to the data quality issue has been to throw money at the problem. Money for data remediation, for data engineers, for data management platforms, for pipeline building and on-going pipeline management, all underpinned by the cloud, rising Spark, memory and compute costs.")}</p>
            <p>{rich("Organisations are now recognising that all of these spiralling costs outweigh the potential savings that can be made by adopting AI and are questioning the business case and value.")}</p>
          </Reveal>
          <Reveal delay={0.1} className="tile flex flex-col overflow-hidden lg:col-span-7">
            <div className="relative aspect-[16/9]" aria-hidden="true">
              <Image src="/assets/brand/poster-10-reasons.webp" alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="tile-img object-cover object-[50%_50%]" />
            </div>
            <div className="px-7 pb-9 pt-2 sm:px-10 lg:px-12 lg:pb-12">
              <span className="mark mb-6" aria-hidden="true" />
              <p className="font-display text-[clamp(1.35rem,2vw,1.75rem)] font-normal leading-[1.3] tracking-[-0.015em] text-q-ink">{rich("A different approach is needed. A scalable data platform that does not rely on Spark, is powered by an efficient SQL engine, with streaming data capabilities, and workflow-specific agentic teams focused on specific industry use cases. The answer is QBricks.")}</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <QuotePanel
        large="More than 40% of agentic AI projects will be cancelled by the end of 2027."
        split
        tone="ink"
        support="Gartner gives three reasons:"
        bullets={["Escalating costs", "Unclear business value", "Inadequate risk controls"]}
        source={GARTNER}
      />

      <LetterList
        id="clear"
        across
        eyebrow="CLEAR data, powered by EOS"
        heading="Five commitments on every deployment"
        sub="Introducing CLEAR. Our Data & Agentic Framework. [Read how the CLEAR framework tackles the challenges outlined by Gartner](/why-qbricks/)."
        rows={[
          { letter: "C", word: "Contracted", heading: "Logic agreed, versioned and published", text: "Every pipeline starts from an ODCS data contract, before any data moves.", pill: "Inadequate risk controls" },
          {
            letter: "L",
            word: "Local",
            heading: "Sovereign by design",
            text: "Your environment, your cloud, your models, with no data egress.",
            pill: "Inadequate risk controls",
            links: [
              { label: "Bring your own cloud", href: "/product/bring-your-own-cloud" },
              { label: "Bring your own model", href: "/product/bring-your-own-model" },
            ],
          },
          {
            letter: "E",
            word: "Efficient",
            heading: "Capped compute, less a gain share",
            text: "QBricks removes up to 90% of compute costs* on the work you move to it.",
            pill: "Escalating costs",
            links: [{ label: "Compute savings", href: "/product/compute-savings" }],
          },
          {
            letter: "A",
            word: "Auditable",
            heading: "Evidence behind every decision",
            text: "Open a decision and see the evidence, model version and approval behind it.",
            pill: "Inadequate risk controls",
            links: [{ label: "Agentic Crew", href: "/product/agents/agentic-crew" }],
          },
          {
            letter: "R",
            word: "Real-time",
            heading: "Always working on current data",
            text: "A corrected record updates every figure that depends on it.",
            pill: "Unclear business value",
            links: [
              { label: "Streaming data", href: "/product/streaming-data" },
              { label: "ML Models", href: "/product/ml-models" },
            ],
          },
        ]}
        links={[{ label: "What CLEAR means", href: "/why-qbricks/clear" }]}
      />

      <Section>
        <SectionHead eyebrow="From our white papers" heading="Trusted data is overpriced. There has to be a better way." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          <li className="sm:col-span-2">
            <Card index={0} tagTone="muted" item={{ tag: "White paper · Why the AI numbers don't add up", value: "$650B", text: "of annual revenue, in perpetuity, required for a 10% return on the AI infrastructure buildout, per J.P. Morgan analysts.", href: "/resources/whitepapers/ai-compute-numbers", image: "/assets/brand/resources/wp-ai-compute-numbers.webp", imageSide: true }} />
          </li>
          <li className="">
            <Card index={1} tagTone="muted" item={{ tag: "White paper · Why the AI numbers don't add up", value: "100×", text: "the compute a reasoning model can need over single-shot inference, while most “AI spend” still feeds data preparation.", href: "/resources/whitepapers/ai-compute-numbers" }} />
          </li>
          <li className="">
            <Card index={2} tagTone="muted" item={{ tag: "White paper · The hidden cost of Fabric compute", value: "2×", text: "the cost of every data fabric capacity upgrade step, a blunt instrument for what is usually one inefficient pipeline.", href: "/resources/whitepapers/fabric-compute" }} />
          </li>
          <li className="sm:col-span-2 lg:col-span-4">
            <Card index={3} tagTone="muted" item={{ tag: "Cost calculator", title: "Where QBricks takes cost out", text: "Model the saving on your own numbers across the four cost lines an organisation carries to keep data fit for use.", href: "/resources/cost-calculator", image: "/assets/brand/resources/wp-cfo-compute-cost.webp", imageSide: true }} />
          </li>
        </ul>
      </Section>

      <Compare
        tone="panel"
        heading="What changes with QBricks"
        before="Data platforms today"
        rows={[
          ["Thousands of ungoverned notebooks", "Data governance enforced (ODCS). No notebooks"],
          ["Teams of data engineers", "Small engineering team (at set-up)"],
          ["Lengthy pipeline build and deployment time-lines", "Streaming data, automated pipeline builds, materialised views"],
          ["AI required data locked at the Bronze layer", "AI ready data available in hours not years"],
          ["On-going compute costs", "Fixed compute costs. On premise, or on private cloud."],
          [
            "Spark and memory require new data centres and have an environmental impact",
            "A non-Spark engine means data can be processed on site, or with existing hardware, significantly reducing the need for new data centres",
          ],
        ]}
      />

      <Section id="works-with" divider="none">
        <SectionHead
          layout="split"
          heading="Works with the platforms your organisation already runs."
          intro={
            <p>
              {rich(
                "Many organisations have already made significant investments in data platforms. QBricks works with Databricks, Microsoft Fabric, Snowflake or your own database via SQL push-down, delivering governed, portable data products in open formats.",
              )}
            </p>
          }
        />
        <div className="mt-12 overflow-hidden border-y border-black/10 lg:mt-16">
          <ul className="-ml-px -mt-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((logo) => (
              <li key={logo.name} className="flex h-24 min-w-0 items-center justify-center border-l border-t border-black/10 px-6 lg:h-28">
                <Image src={logo.src} alt={logo.name} width={logo.w} height={logo.h} sizes="160px" className={`w-auto max-w-full object-contain opacity-90 transition-opacity hover:opacity-100 ${logo.cls}`} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <GainShareNote />

      <ClosingCta
        heading="See what QBricks can save your organisation."
        primary={{ label: "Evaluate your workload", href: "/contact" }}
        secondary={{ label: "Explore the platform", href: "/product" }}
      />
    </main>
  );
}
