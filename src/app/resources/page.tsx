import { ArrowRight, Play, Plus } from "lucide-react";
import { whitepaperImage, whitepapers } from "./whitepapers/data";
import { insightImage, insights } from "./insights/data";
import Link from "next/link";
import Image from "next/image";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";
import { CTA, SECONDARY_CTA } from "@/lib/story";

export const metadata = pageMeta({
  title: "White papers, cost calculator and plain answers",
  description:
    "White papers, insights, a video and a cost calculator from QBricks, plus plain answers on compute cost, how we are paid and what each term means.",
  path: "/resources",
});

// One card per platform page under /resources/qbricks-*.
// logoCls sets each logo by optical size, as on the homepage logo row (wide marks shorter, compact marks taller).
const platformPages: Array<{ partner: string; logo: string; logoAlt?: string; logoCls: string; href: string; text: string; cta?: string }> = [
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
  {
    partner: "your own database",
    logo: "/assets/partners/Oracle.png",
    logoAlt: "Oracle",
    logoCls: "h-7",
    href: "/integrations",
    text: "Data products delivered to a database you run yourself, such as an Oracle database on your own premises.",
    cta: "See all integrations",
  },
];

// The plain glossary of the site. Wording follows Context/website-overhaul-dec-2026/STRATEGY.md
// (sections 1, 3, 4, 5 and 11). The same text feeds the visible FAQ and the FAQ structured data.
// The three cost questions come straight after "What is QBricks?": they are the first things a CFO asks.
const faqs: Array<{ id: string; question: string; answer: string[]; link?: { label: string; href: string } }> = [
  {
    id: "what-is-qbricks",
    question: "What is QBricks?",
    answer: [
      "QBricks is a streaming data management platform that significantly reduces your compute costs. Compute is the processing power you pay for. QBricks runs your data pipelines, the jobs that get data ready for AI, on one machine in place of a cluster of many. So the compute bill for the work you move is far lower, capped and fixed. Our aim is data ready in hours, not months.",
      "It connects to your core systems, such as core banking and payments, streams changes as they land, and checks every record against rules you agreed in advance. It then builds the pipelines automatically from those rules, not by hand, and delivers the data to the platform you already run.",
    ],
    link: { label: "See how it works", href: "/product" },
  },
  {
    id: "what-does-capped-and-fixed-mean",
    question: "What does capped and fixed mean?",
    answer: [
      "The pipeline work you move to QBricks runs on one machine, sized once for that work. You commit to that machine, so the compute bill for that work is one line that does not rise each time a job runs. That is what we mean by capped and fixed.",
      "It covers the compute for the work you move, not the rest of your platform.",
    ],
    link: { label: "Model it on your own numbers", href: "/resources/cost-calculator" },
  },
  {
    id: "how-is-qbricks-paid",
    question: "How is QBricks paid?",
    answer: [
      "Our fee is a gain share: a share of what you save. We are paid from what you save.",
      "The fee is separate from the compute bill, which is the cost of the one machine. Savings figures on this site are before that share. Ask us for the terms when you request a demo.",
    ],
    link: { label: "Request a demo", href: "/contact" },
  },
  {
    id: "where-does-the-85-come-from",
    question: "Where does the 85% come from?",
    answer: [
      "It is our estimate: up to 85% less compute on each job you move to EOS, our engine. It is an engineering estimate, not a measured result.",
      "The reason is simple. A cluster pays to split work up, pass it between machines and put it back together. One machine does none of that, and after the first load only what has changed is moved. To replace the estimate with a real figure, we will run one of your own data jobs and show you the compute bill before and after.",
    ],
    link: { label: "See the test results", href: "/eos#benchmarks" },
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
      "EOS is our engine, inside QBricks. It does the work: it takes the data in, builds the pipelines and runs the queries.",
      "Pipeline work runs on one machine in place of a cluster. Our large first-load test, 12 TB at once, used nine machines. Day to day, only what has changed is moved. Our estimate is up to 85% less compute on each job you move.",
    ],
    link: { label: "Read about EOS", href: "/eos" },
  },
  {
    id: "does-it-replace-my-platform",
    question: "Does it replace Microsoft Fabric or Snowflake?",
    answer: [
      "No. QBricks works with Microsoft Fabric, Snowflake or your own database.",
      "QBricks takes on connecting to your core systems, checking every record against its data contract, and building the pipelines and the data products on low-cost compute. Your platform keeps doing what it does today: hosting and cataloguing your data, serving BI and analytics, and running your machine learning and AI. The pipeline work you choose moves to EOS, and everything else stays where it is. Each platform page lists who does what.",
    ],
    link: { label: "See how it fits each platform", href: "/integrations" },
  },
  {
    id: "where-does-it-run",
    question: "Where does it run?",
    answer: [
      "The engine runs as a container inside your own environment, and your data never leaves it. The container inherits the host platform's identity, encryption and access controls.",
    ],
  },
  {
    id: "how-fast-is-it",
    question: "How fast is it?",
    answer: [
      "Our aim is a new governed data product, ready for your AI team in hours, not months of waiting on pipelines. That is a stated aim, not a measured result.",
      "What we have measured is the speed of the engine. In our own test runs, not independently audited and not comparable to published TPC results, EOS took in 1 TB of raw CSV data every 50.6 seconds (a single run of 12.08 TB on nine cloud machines, 29 Sept 2026) and built complex data sets across 866 million records in 14.5 seconds on one machine (22 queries derived from TPC-H). These are batch tests of engine speed, not delivery time at a client.",
    ],
    link: { label: "See the test results", href: "/eos#benchmarks" },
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

// Hero chips: the questions and the calculator first, then the library in page order.
const chips = [
  { href: "#faq", label: "New here? Start with the questions" },
  { href: "/resources/cost-calculator", label: "Cost calculator" },
  { href: "#white-papers", label: "White papers" },
  { href: "#watch", label: "Video" },
  { href: "#insights", label: "Insights" },
  { href: "#platforms", label: "How it fits your platform" },
];

// The library leads with compute cost. Papers not listed keep their order after these; the regulation paper goes last.
const FEATURED_PAPER = "cfo-compute-cost";
const PAPER_ORDER = ["query-at-scale", "memory-compute-hedge", "compute-commodity-hedge", "fabric-compute", "ai-compute-numbers", "new-paradigm"];
const LAST_PAPER = "realtime-regulation";

// Card titles on this index are marketing copy, so two papers show a display title here.
// The papers keep their own titles on their own pages and in the PDFs.
const DISPLAY_TITLES: Record<string, string> = {
  "stuck-at-bronze": "Getting past the Bronze layer.",
  "memory-compute-hedge": "A hedge against the rising cost of memory and compute.",
};
const displayTitle = (paper: { slug: string; title: string }) => DISPLAY_TITLES[paper.slug] ?? paper.title;

// Kicker labels in sentence case, keeping acronyms and product names as they are.
const KEEP_CASE = new Set(["Microsoft", "Fabric"]);
const sentenceCase = (label: string) =>
  label
    .split(" ")
    .map((word, i) => (i === 0 || KEEP_CASE.has(word) || word === word.toUpperCase() ? word : word.toLowerCase()))
    .join(" ");

// The opening of a standfirst in whole sentences, so a card excerpt never stops mid-sentence.
function leadSentences(text: string, max = 260) {
  const sentences = text.split(/(?<=[.?!])\s+/);
  let lead = sentences[0];
  for (const sentence of sentences.slice(1)) {
    if (lead.length + 1 + sentence.length > max) break;
    lead += ` ${sentence}`;
  }
  return lead;
}

const videos = [
  {
    href: "/resources/10-reasons-why",
    poster: "/assets/brand/poster-10-reasons.webp",
    title: <>10 reasons why <QBricksText />.</>,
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
        <p className="text-xs font-medium text-q-gray-500">{brand(sentenceCase(kicker))}</p>
        <h3 className="mt-2 flex-1 text-lg font-black leading-snug tracking-tight text-q-ink">{brand(title)}</h3>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-q-ink transition-colors group-hover:text-q-brand-deep">
          {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default function ResourcesPage() {
  const featured = whitepapers.find((paper) => paper.slug === FEATURED_PAPER) ?? whitepapers[0];
  const rank = (slug: string) => {
    if (slug === LAST_PAPER) return PAPER_ORDER.length + 1;
    const listed = PAPER_ORDER.indexOf(slug);
    return listed === -1 ? PAPER_ORDER.length : listed;
  };
  const papers = whitepapers.filter((paper) => paper !== featured).sort((a, b) => rank(a.slug) - rank(b.slug));

  // At three columns, 3n+1 cards put four two-up (2 + 2, then threes) and 3n+2 cards put two two-up.
  const twoUp = ["", "xl:[&>*:nth-child(-n+4)]:col-span-3", "xl:[&>*:nth-child(-n+2)]:col-span-3"][papers.length % 3];

  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5 pb-[max(22vw,172px)] page-hero">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src="/assets/brand/resources/resources-hero.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>
        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">Resources</p>
          <h1 className="h-display mx-auto max-w-4xl">White papers, insights and plain answers.</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl">
            Everything we have published on <QBricksText />. Read the papers, watch the video or open the cost calculator. New to <QBricksText />? Start with the questions. They explain what it is, what it costs and what each term means.
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link href={CTA.href} className="btn-primary group">
              {CTA.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href={SECONDARY_CTA.href} className="btn-secondary">
              {SECONDARY_CTA.label}
            </Link>
          </div>
          <nav className="mt-10 flex flex-wrap justify-center gap-2" aria-label="On this page">
            {chips.map((chip) => (
              <Link key={chip.href} href={chip.href} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-bold text-q-gray-700 transition-colors hover:border-q-brand/40 hover:text-q-ink">
                {chip.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="container-x space-y-24 pb-20 pt-20 lg:pb-28 lg:pt-28">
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
              <p className="text-sm font-medium text-q-brand-deep">{brand(sentenceCase(featured.category))}</p>
              <h3 className="mt-3 text-3xl font-black leading-tight tracking-tight text-q-ink md:text-4xl">{brand(displayTitle(featured))}</h3>
              <p className="mt-5 text-lg leading-relaxed text-q-gray-600">{brand(leadSentences(featured.standfirst))}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-bold text-q-ink transition-colors group-hover:text-q-brand-deep">
                Read and download <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
          {/* Two columns from md (an odd last card sits centred). Three from xl: when the count does not divide by three, the first cards go two-up so no row ends with a stranded card. */}
          <div className={`grid gap-6 md:grid-cols-4 md:[&>*]:col-span-2 md:max-xl:[&>*:last-child:nth-child(odd)]:col-start-2 xl:grid-cols-6 ${twoUp}`}>
            {papers.map((paper) => (
              <StoryCard key={paper.slug} href={`/resources/whitepapers/${paper.slug}`} image={whitepaperImage(paper.slug)} kicker={paper.category} title={displayTitle(paper)} cta="Read and download" />
            ))}
          </div>
        </section>

        {/* Cost calculator */}
        <Link href="/resources/cost-calculator" className="group grid overflow-hidden rounded-[2rem] border border-black/[0.08] bg-q-panel transition-shadow duration-300 hover:shadow-[0_40px_90px_rgba(0,0,0,0.08)] lg:grid-cols-[1fr_0.8fr]">
          <div className="flex flex-col justify-center p-8 md:p-12">
            <p className="eyebrow mb-3">Illustrative cost calculator</p>
            <h2 className="h-sub">Model the saving on your own numbers.</h2>
            <p className="mt-4 max-w-xl text-lg text-q-gray-700">
              Four cost lines an organisation carries to keep data fit for use: the remediation team, pipeline building, build compute and ongoing compute. Put your own figures in each. The result is shown before the <QBricksText /> fee, a gain share: a share of what you save.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-bold text-q-ink transition-colors group-hover:text-q-brand-deep">
              Open the calculator <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
          <div className="relative hidden min-h-[280px] lg:block">
            <Image src="/assets/brand/poster-use-cases.webp" alt="" fill className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]" sizes="40vw" />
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
                  <Image src={item.logo} alt={item.logoAlt ?? item.partner} width={320} height={40} className={`w-auto max-w-[75%] object-contain transition-transform duration-500 group-hover:scale-105 ${item.logoCls}`} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-black leading-snug text-q-ink sm:max-xl:min-h-[2.75em]">
                    <QBricksText /> works with {item.partner}.
                  </h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-q-gray-600">{item.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-q-ink transition-colors group-hover:text-q-brand-deep">
                    {item.cta ?? `Read how it fits ${item.partner}`} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Questions: the plain glossary of the site */}
        <section>
          <SectionHead id="faq" label="Questions, in plain words." />
          <div className="max-w-4xl divide-y divide-black/[0.08] border-b border-black/[0.08]">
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
