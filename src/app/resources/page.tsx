import { ArrowRight, Play, Plus } from "lucide-react";
import { whitepaperImage, whitepapers } from "./whitepapers/data";
import { insightImage, insights } from "./insights/data";
import Link from "next/link";
import Image from "next/image";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { clip, pageMeta } from "@/lib/seo";
import { CTA } from "@/lib/story";

export const metadata = pageMeta({
  title: "Resources",
  description:
    "White papers, insights, a video and a cost calculator from QBricks, plus plain answers on data products, data contracts and EOS, the engine inside QBricks.",
  path: "/resources",
});

// One card per platform page under /resources/qbricks-*.
// logoCls sets each logo by optical size, as on the homepage logo row (wide marks shorter, compact marks taller).
const platformPages = [
  {
    partner: "Databricks",
    logo: "/assets/partners/Databricks-dark.png",
    logoCls: "h-7",
    href: "/resources/qbricks-databricks",
    text: "Governed data products delivered into Databricks and registered in Unity Catalog.",
  },
  {
    partner: "Microsoft Fabric",
    logo: "/assets/partners/Fabric-dark.png",
    logoCls: "h-10",
    href: "/resources/qbricks-fabric",
    text: "Governed data products landed in OneLake as Delta tables, ready for Power BI.",
  },
  {
    partner: "Snowflake",
    logo: "/assets/partners/Snowflake.png",
    logoCls: "h-9",
    href: "/resources/qbricks-snowflake",
    text: "Governed data products delivered to Snowflake as open Iceberg tables.",
  },
  {
    partner: "Quantexa",
    logo: "/assets/partners/Quantexa-dark.png",
    logoCls: "h-7",
    href: "/resources/qbricks-quantexa",
    text: "Data products mapped field by field to the Quantexa data model.",
  },
  {
    partner: "Cloudera",
    logo: "/assets/partners/Cloudera_logo.webp",
    logoCls: "h-[1.375rem]",
    href: "/resources/qbricks-cloudera",
    text: "Governed data products delivered to your Cloudera platform.",
  },
  {
    partner: "Alteryx",
    logo: "/assets/partners/Alteryx.png",
    logoCls: "h-9",
    href: "/resources/qbricks-alteryx",
    text: "Governed data landed in the stores your Alteryx workflows already read.",
  },
];

// The plain glossary of the site. Wording follows Context/website-overhaul-dec-2026/STRATEGY.md
// (sections 1, 3, 4 and 5). The same text feeds the visible FAQ and the FAQ structured data.
const faqs: Array<{ id: string; question: string; answer: string[]; link?: { label: string; href: string } }> = [
  {
    id: "what-is-qbricks",
    question: "What is QBricks?",
    answer: [
      "QBricks is a streaming data management platform: it turns the data in your systems of record into governed data products for AI, in hours, not months, on far less compute.",
      "It connects to your systems of record, such as core banking and payments, streams changes as they land, and checks every record against rules you agreed in advance. It then builds the pipelines automatically from those rules, not by hand, and delivers the data to the platform you already run.",
    ],
    link: { label: "See how it works", href: "/product" },
  },
  {
    id: "what-is-a-data-product",
    question: "What is a data product?",
    answer: [
      "A data product is a clean, approved data set that carries its rules, quality score and history with it. It is what QBricks delivers to your AI teams.",
      "Data products are built from metadata, the description of your data and the rules it must meet, not from hand-built pipelines.",
    ],
    link: { label: "See the sample data products", href: "/solutions/data-products" },
  },
  {
    id: "what-is-a-data-contract",
    question: "What is a data contract?",
    answer: [
      "A data contract is the set of rules you agree in advance for a data set, written down: the structure of the data, the quality thresholds it must meet and who owns it.",
      "Every record is checked against its data contract before it lands. Anything that fails is stopped and shown to a person. The contracts are written in the Open Data Contract Standard (ODCS).",
    ],
  },
  {
    id: "what-is-eos",
    question: "What is EOS?",
    answer: [
      "EOS is the engine inside QBricks. It does the work: it takes the data in, builds the pipelines and runs the queries.",
      "Pipeline work runs on one machine in place of a cluster. We put the saving at up to 85% less compute per job moved to EOS (our estimate).",
    ],
    link: { label: "Read about EOS", href: "/eos" },
  },
  {
    id: "does-it-replace-my-platform",
    question: "Does it replace Databricks, Microsoft Fabric or Snowflake?",
    answer: [
      "No. QBricks works with Databricks, Microsoft Fabric, Snowflake or your own database.",
      "QBricks takes on connecting to your systems of record, checking every record against its data contract, and building the pipelines and the data products on low-cost compute. Your platform keeps doing what it does today: hosting and cataloguing your data, serving BI and analytics, and running your machine learning and AI. The pipeline work you choose moves to EOS, and everything else stays where it is. Each platform page lists who does what.",
    ],
    link: { label: "See how it fits each platform", href: "/integrations" },
  },
  {
    id: "where-does-it-run",
    question: "Where does it run?",
    answer: [
      "The engine runs as a container inside your environment, and data never leaves your tenancy. The container inherits the host platform's identity, encryption and access controls.",
    ],
  },
  {
    id: "how-fast-is-it",
    question: "How fast is it?",
    answer: [
      "Our aim is a new governed data product, ready for your AI team in hours, not months of waiting on pipelines. That is a stated aim, not a measured result.",
      "What we have measured is the speed of the engine. In our own test runs, not independently audited and not comparable to published TPC results, EOS took in 1 TB of raw CSV data every 50.6 seconds (a single run of 12.08 TB on nine cloud machines, 29 Sept 2026) and built complex data sets across 866 million records in 14.5 seconds on one machine (22 queries derived from TPC-H). These are batch tests of engine speed, not delivery time at a client.",
    ],
    link: { label: "Read the benchmarks", href: "/eos#benchmarks" },
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer.join(" ") },
  })),
};

const sections = [
  { id: "white-papers", label: "White papers" },
  { id: "watch", label: "Video" },
  { id: "insights", label: "Insights" },
  { id: "platforms", label: "How it fits your platform" },
  { id: "faq", label: "Questions" },
];

const videos = [
  {
    href: "/resources/10-reasons-why",
    poster: "/assets/brand/poster-10-reasons.webp",
    title: <>10 reasons why <QBricksText /></>,
    text: "Ten reasons to use QBricks to get governed data to your AI teams, in one short video.",
  },
];

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

function SectionHead({ id, label }: { id: string; label: string }) {
  return (
    <div id={id} className="mb-8 flex scroll-mt-28 items-end justify-between gap-6 border-b border-black/[0.08] pb-4">
      <h2 className="h-sub">{label}</h2>
    </div>
  );
}

/** Image-led card used for white papers and insights. */
function StoryCard({ href, image, kicker, title, cta }: { href: string; image: string; kicker: string; title: string; cta: string }) {
  return (
    <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/[0.08] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_rgba(0,0,0,0.08)]">
      <div className="relative aspect-[3/2] overflow-hidden bg-q-panel">
        <Image src={image} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-q-gray-500">{brand(kicker)}</p>
        <h3 className="mt-2 flex-1 text-lg font-black leading-snug tracking-tight text-q-ink">{brand(title)}</h3>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-q-ink transition-colors group-hover:text-q-brand-deep">
          {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default function ResourcesPage() {
  // Lead with a paper on the lead message (data products), not the regulation paper, which goes last.
  const featured = whitepapers.find((paper) => paper.slug === "shift-right") ?? whitepapers[0];
  const rest = whitepapers.filter((paper) => paper !== featured);
  const papers = [...rest.filter((paper) => paper.slug !== "realtime-regulation"), ...rest.filter((paper) => paper.slug === "realtime-regulation")];

  // At three columns, 3n+1 cards put four two-up (2 + 2, then threes) and 3n+2 cards put two two-up.
  const twoUp = ["", "xl:[&>*:nth-child(-n+4)]:col-span-3", "xl:[&>*:nth-child(-n+2)]:col-span-3"][papers.length % 3];

  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5 pb-[22vw] page-hero">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[19vw]" aria-hidden="true">
          <Image src="/assets/brand/resources/resources-hero.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>
        <div className="container-x relative z-10">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Resources</p>
            <h1 className="h-display">White papers, insights and plain answers.</h1>
            <p className="mt-6 text-lg leading-relaxed text-q-gray-700 md:text-xl">
              Everything we have published on <QBricksText />. Read the papers, watch the video or open the cost calculator. New to <QBricksText />? The questions at the foot of the page explain what it is and what each term means.
            </p>
            <div className="mt-8">
              <Link href={CTA.href} className="btn-primary group">
                {CTA.label} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <nav className="mt-10 flex flex-wrap gap-2" aria-label="On this page">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full border border-black/10 bg-white/80 px-4 py-2 text-sm font-bold text-q-gray-700 backdrop-blur transition-colors hover:border-q-brand/40 hover:text-q-ink">
                {s.label}
              </a>
            ))}
            <Link href="/resources/cost-calculator" className="rounded-full border border-black/10 bg-white/80 px-4 py-2 text-sm font-bold text-q-gray-700 backdrop-blur transition-colors hover:border-q-brand/40 hover:text-q-ink">
              Cost calculator
            </Link>
          </nav>
        </div>
      </section>

      <div className="container-x space-y-24 pb-8 pt-20 lg:pt-28">
        {/* White papers */}
        <section>
          <SectionHead id="white-papers" label="White papers" />
          <Link
            href={`/resources/whitepapers/${featured.slug}`}
            className="group mb-6 grid overflow-hidden rounded-[2rem] border border-black/[0.08] bg-white transition-shadow duration-300 hover:shadow-[0_40px_90px_rgba(0,0,0,0.08)] lg:grid-cols-[1.2fr_1fr]"
          >
            <div className="relative aspect-[3/2] overflow-hidden bg-q-panel lg:aspect-auto lg:min-h-[420px]">
              <Image src={whitepaperImage(featured.slug)} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 1280px) 55vw, 100vw" />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="text-sm font-medium text-q-brand-deep">{brand(featured.category)}</p>
              <h3 className="mt-3 text-3xl font-black leading-tight tracking-tight text-q-ink md:text-4xl">{brand(featured.title)}</h3>
              <p className="mt-5 text-lg leading-relaxed text-q-gray-600">{brand(clip(featured.standfirst, 220))}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-bold text-q-ink transition-colors group-hover:text-q-brand-deep">
                Read and download <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
          {/* Two columns from md (an odd last card sits centred). Three from xl: when the count does not divide by three, the first cards go two-up so no row ends with a stranded card. */}
          <div className={`grid gap-6 md:grid-cols-4 md:[&>*]:col-span-2 md:max-xl:[&>*:last-child:nth-child(odd)]:col-start-2 xl:grid-cols-6 ${twoUp}`}>
            {papers.map((paper) => (
              <StoryCard key={paper.slug} href={`/resources/whitepapers/${paper.slug}`} image={whitepaperImage(paper.slug)} kicker={paper.category} title={paper.title} cta="Read and download" />
            ))}
          </div>
        </section>

        {/* Cost calculator */}
        <Link href="/resources/cost-calculator" className="group grid overflow-hidden rounded-[2rem] border border-black/[0.08] bg-q-panel transition-shadow duration-300 hover:shadow-[0_40px_90px_rgba(0,0,0,0.08)] lg:grid-cols-[1fr_0.8fr]">
          <div className="flex flex-col justify-center p-8 md:p-12">
            <p className="eyebrow mb-3">Illustrative cost calculator</p>
            <h2 className="h-sub">Model the saving on your own numbers</h2>
            <p className="mt-4 max-w-xl text-lg text-q-gray-700">
              Four cost lines an organisation carries to keep data fit for use: the remediation team, pipeline building, build compute and ongoing compute. Put your own figures in each. The result is a gross saving: it leaves out the <QBricksText /> fee.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-bold text-q-ink transition-colors group-hover:text-q-brand-deep">
              Open the calculator <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
          <div className="relative hidden min-h-[280px] lg:block">
            <Image src={whitepaperImage("cfo-compute-cost")} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="40vw" />
          </div>
        </Link>

        {/* Watch */}
        <section>
          <SectionHead id="watch" label="Video" />
          <div className="grid gap-6">
            {videos.map((v) => (
              <Link key={v.href} href={v.href} className="group overflow-hidden rounded-[2rem] border border-black/[0.08] bg-white transition-shadow duration-300 hover:shadow-[0_40px_90px_rgba(0,0,0,0.08)] lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-center">
                <div className="relative aspect-video overflow-hidden bg-q-panel">
                  <Image src={v.poster} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 1024px) 60vw, 100vw" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-q-brand text-white shadow-[0_12px_40px_rgba(0,0,0,0.18)] transition-transform duration-300 group-hover:scale-105">
                      <Play className="ml-1 h-6 w-6 fill-current" />
                    </span>
                  </span>
                </div>
                <div className="p-7 md:p-10">
                  <h3 className="text-2xl font-black tracking-tight text-q-ink">{v.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-q-gray-600">{brand(v.text)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Insights */}
        <section>
          <SectionHead id="insights" label="Insights" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {insights.map((item) => (
              <StoryCard key={item.slug} href={`/resources/insights/${item.slug}`} image={insightImage(item.slug)} kicker={item.category} title={item.title} cta="Read the insight" />
            ))}
          </div>
        </section>

        {/* Platform pages */}
        <section>
          <SectionHead id="platforms" label="How it fits your platform" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {platformPages.map((item) => (
              <Link key={item.partner} href={item.href} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/[0.08] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_rgba(0,0,0,0.08)]">
                <div className="flex h-32 items-center justify-center border-b border-black/[0.06] bg-q-panel">
                  <Image src={item.logo} alt={item.partner} width={320} height={40} className={`w-auto max-w-[75%] object-contain transition-transform duration-500 group-hover:scale-105 ${item.logoCls}`} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-black leading-snug text-q-ink sm:max-xl:min-h-[2.75em]">
                    <QBricksText /> works with {item.partner}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-q-gray-600">{item.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-q-ink transition-colors group-hover:text-q-brand-deep">
                    Read how it fits {item.partner} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Questions: the plain glossary of the site */}
        <section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHead id="faq" label="Questions, in plain words" />
          </div>
          <div className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {faqs.map(({ id, question, answer, link }) => (
              <details key={id} id={id} className="group scroll-mt-28 py-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-black text-q-ink">
                  <span>{brand(question)}</span>
                  <Plus className="h-5 w-5 shrink-0 text-q-brand-ember transition-transform duration-300 group-open:rotate-45" />
                </summary>
                {answer.map((paragraph) => (
                  <p key={paragraph} className="mt-3 max-w-2xl leading-relaxed text-q-gray-600">
                    {brand(paragraph)}
                  </p>
                ))}
                {link && (
                  <p className="mt-4">
                    <Link href={link.href} className={textLink}>
                      {link.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </p>
                )}
              </details>
            ))}
          </div>
        </section>
      </div>

      <ClosingCta secondary />
    </main>
  );
}
