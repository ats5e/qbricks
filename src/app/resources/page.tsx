import { ArrowRight, Play, Plus } from "lucide-react";
import { whitepaperImage, whitepapers } from "./whitepapers/data";
import { insightImage, insights } from "./insights/data";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { inlineLink } from "@/components/ui/rich";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Resources",
  description:
    "Insights and FAQ on AI-ready metadata management, data contracts, lakehouse governance, AML and KYC data foundations.",
  path: "/resources",
});

const capabilityOverviews = [
  {
    partner: "Databricks",
    logo: "/assets/partners/Databricks-dark.png",
    href: "/resources/qbricks-databricks",
    text: "Governed, AI-ready data products delivered straight into Unity Catalog.",
  },
  {
    partner: "Microsoft Fabric",
    logo: "/assets/partners/Fabric-dark.png",
    href: "/resources/qbricks-fabric",
    text: "Contract-enforced Delta Parquet landed in OneLake, read instantly by Power BI.",
  },
  {
    partner: "Snowflake",
    logo: "/assets/partners/Snowflake.png",
    href: "/resources/qbricks-snowflake",
    text: "Open Iceberg tables into the data cloud, credits stay free for Cortex AI.",
  },
  {
    partner: "Quantexa",
    logo: "/assets/partners/Quantexa-dark.png",
    href: "/resources/qbricks-quantexa",
    text: "Entity-ready products, field-mapped to the Quantexa data model.",
  },
  {
    partner: "Cloudera",
    logo: "/assets/partners/Cloudera_logo.webp",
    href: "/resources/qbricks-cloudera",
    text: "Trusted, ODCS-governed data products for the Cloudera lakehouse.",
  },
  {
    partner: "Alteryx",
    logo: "/assets/partners/Alteryx.png",
    href: "/resources/qbricks-alteryx",
    text: "Governed data landed in the stores your Alteryx workflows already read.",
  },
];

const faqs: Array<{ id: string; question: ReactNode; answer: ReactNode }> = [
  { id: "what-is-qbricks", question: <>What exactly is <QBricksText />?</>, answer: "An AI-enabled metadata management platform that builds and deploys data quality and ETL workflows through Data Contracts and Data Products." },
  { id: "deployment-speed", question: "How fast can we deploy?", answer: "Hours, not weeks. Single-file deployment covers both infrastructure and workloads." },
  { id: "supported-platforms", question: "Which platforms does it work with?", answer: <>Databricks, Microsoft Fabric, Snowflake, or your own on-premise database, via SQL push-down. <QBricksText /> is cloud-agnostic, delivering in open, portable formats.</> },
  { id: "security", question: "How secure is it?", answer: "Enterprise-grade security applying your organisation's own standards, full auditability and human-in-the-loop control over agentic automation." },
  { id: "expected-results", question: "What results can we expect?", answer: <>Fewer data-quality issues, deployment in hours, lower compute cost on <Link href="/product/bring-your-own-cloud" className={inlineLink}>local compute</Link>, and end-to-end auditability.</> },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { q: "What exactly is QBricks?", a: "An AI-enabled metadata management platform that builds and deploys data quality and ETL workflows through Data Contracts and Data Products." },
    { q: "How fast can we deploy?", a: "Hours, not weeks. Single-file deployment covers both infrastructure and workloads." },
    { q: "Which platforms does it work with?", a: "Databricks, Microsoft Fabric, Snowflake, or your own on-premise database, via SQL push-down. QBricks is cloud-agnostic, delivering in open, portable formats." },
    { q: "How secure is it?", a: "Enterprise-grade security applying your organisation's own standards, full auditability and human-in-the-loop control over agentic automation." },
    { q: "What results can we expect?", a: "Fewer data-quality issues, deployment in hours, lower compute cost on local compute, and end-to-end auditability." },
  ].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const sections = [
  { id: "white-papers", label: "White papers" },
  { id: "watch", label: "Watch" },
  { id: "insights", label: "Insights" },
  { id: "capability-overviews", label: "Capability overviews" },
  { id: "faq", label: "FAQ" },
];

const videos = [
  {
    href: "/resources/10-reasons-why",
    poster: "/assets/brand/poster-10-reasons.webp",
    title: <>10 reasons why <QBricksText /></>,
    text: "See how governed data becomes an AI-ready foundation, no hand-built pipelines, delivered in open, portable formats.",
  },

];

// The link line at the foot of a tile: the whole tile is the link, so this is a span.
const tileLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep";
const tileArrow = "h-4 w-4 transition-transform duration-300 group-hover:translate-x-1";

// One tile for the whole library: the soft panel, as on the homepage.
const tile = "tile group transition-colors duration-300 hover:bg-q-panel-hover";

// The glass band at the foot of the hero: the same height as every other centred hero.
const HERO_BAND = "clamp(170px, 20vw, 320px)";

function SectionHead({ id, label }: { id: string; label: string }) {
  return (
    <div id={id} className="mb-8 scroll-mt-28 border-b border-black/10 pb-6 md:mb-10 md:pb-8">
      <h2 className="h-section">{label}</h2>
    </div>
  );
}

/*
 * Wide cards (picture beside the words) close every row of the white-paper grid: three columns
 * from lg, two from md. With one card over, the first and fourth cards go wide (a zig-zag);
 * with two over, the first. "md" = wide from md up; "lg" = wide from lg only; "mdOnly" = wide
 * at md (two columns) only, for an odd count with no wide cards at lg.
 */
type Wide = "md" | "lg" | "mdOnly" | null;
function wideCards(n: number): Wide[] {
  const r = n % 3;
  const lg = new Set<number>(r === 2 ? [0] : r === 1 && n >= 4 ? [0, 3] : []);
  let run = 0;
  let mdOk = true;
  for (let i = 0; i < n; i++) {
    if (lg.has(i)) {
      if (run % 2) mdOk = false;
      run = 0;
    } else run++;
  }
  if (run % 2) mdOk = false;
  return Array.from({ length: n }, (_, i) => {
    if (lg.has(i)) return mdOk ? "md" : "lg";
    if (!mdOk && i === n - 1 && n % 2 === 1) return "mdOnly";
    return null;
  });
}

const WIDE: Record<Exclude<Wide, null>, { span: string; grid: string; image: string; text: string; flip: string; pad: string; title: string }> = {
  md: {
    span: "md:col-span-2",
    grid: "md:grid md:grid-cols-2 lg:grid-cols-12",
    image: "md:aspect-auto md:min-h-[17rem] lg:col-span-7",
    text: "lg:col-span-5",
    flip: "md:order-last",
    pad: "md:p-9 lg:p-8 xl:px-10 xl:pt-10",
    title: "md:text-[1.625rem] md:leading-[1.15] lg:text-[1.5rem] xl:text-[1.875rem]",
  },
  lg: {
    span: "lg:col-span-2",
    grid: "lg:grid lg:grid-cols-12",
    image: "lg:aspect-auto lg:min-h-[17rem] lg:col-span-7",
    text: "lg:col-span-5",
    flip: "lg:order-last",
    pad: "lg:p-8 xl:px-10 xl:pt-10",
    title: "lg:text-[1.5rem] lg:leading-[1.15] xl:text-[1.875rem]",
  },
  mdOnly: {
    span: "md:col-span-2 lg:col-span-1",
    grid: "md:max-lg:grid md:max-lg:grid-cols-2",
    image: "md:max-lg:aspect-auto md:max-lg:min-h-[17rem]",
    text: "",
    flip: "",
    pad: "md:max-lg:p-9",
    title: "md:max-lg:text-[1.625rem] md:max-lg:leading-[1.15]",
  },
};

/*
 * Brand pictures on a pure white ground: shown whole (contain) in a wide card's tall picture
 * cell, where the multiply blend lets the white take the tile colour, so the glass is never
 * cut by the card edge. Every other picture fills its cell, framed low where the glass sits.
 */
const WHITE_GROUND = new Set(["query-at-scale", "realtime-regulation", "compute-commodity-hedge"].map(whitepaperImage));
const LOW_FRAME = { objectPosition: "50% 70%" };

/** Image-led tile used for white papers and insights. Wide: the picture sits beside the words. */
function StoryCard({
  href,
  image,
  kicker,
  title,
  cta,
  wide = null,
  flip = false,
}: {
  href: string;
  image: string;
  kicker: string;
  title: string;
  cta: string;
  wide?: Wide;
  flip?: boolean;
}) {
  const w = wide ? WIDE[wide] : null;
  const whole = w && WHITE_GROUND.has(image);
  return (
    <Link href={href} className={`${tile} flex h-full flex-col ${w ? `${w.span} ${w.grid}` : ""}`}>
      <div className={`relative aspect-[3/2] overflow-hidden ${w ? `${w.image} ${flip ? w.flip : ""}` : ""}`}>
        <Image
          src={image}
          alt=""
          fill
          className={`tile-img ${whole ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.03]`}
          style={w && !whole ? LOW_FRAME : undefined}
          sizes={w ? "(min-width: 1024px) 38vw, (min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"}
        />
      </div>
      <div className={`flex flex-1 flex-col px-6 pb-7 pt-6 sm:px-7 lg:px-8 lg:pb-8 ${w ? `${w.text} ${w.pad}` : ""}`}>
        <p className="text-sm leading-snug text-q-gray-600">{brand(kicker)}</p>
        <h3 className={`h-card mt-3 transition-colors group-hover:text-q-brand-deep ${w ? w.title : ""}`}>{brand(title)}</h3>
        <span className={`${tileLink} mt-auto pt-8`}>
          {cta} <ArrowRight className={tileArrow} />
        </span>
      </div>
    </Link>
  );
}

const chip = "rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-q-gray-700 transition-colors hover:border-black/25 hover:text-q-ink";

export default function ResourcesPage() {
  const [featured, ...papers] = whitepapers;

  const wide = wideCards(papers.length);
  const lgWide = wide.flatMap((w, i) => (w ? [i] : []));

  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero: centred, as every other centred hero, with the glass band at its foot. */}
      <section className="page-hero relative overflow-hidden" style={{ paddingBottom: `calc(${HERO_BAND} + 2rem)` }}>
        <div className="pointer-events-none absolute inset-x-0 bottom-0" style={{ height: HERO_BAND }} aria-hidden="true">
          <Image src="/assets/brand/resources/resources-hero.webp" alt="" fill priority className="object-cover" style={{ objectPosition: "50% 85%" }} sizes="100vw" />
        </div>
        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-5">Resources</p>
          <h1 className="h-display mx-auto max-w-4xl text-balance">Make data your competitive edge.</h1>
          <p className="lede mx-auto mt-6 max-w-3xl [text-wrap:pretty] sm:mt-7">
            Capability overviews, white papers and field-tested thinking on governed, AI-ready data, plus an illustrative calculator to model the saving on your own numbers. Everything a CDO, risk or financial-crime team needs to make the case for getting the data foundation right.
          </p>
          <nav className="mt-9 flex flex-wrap justify-center gap-2" aria-label="Resources sections">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={chip}>
                {s.label}
              </a>
            ))}
            <Link href="/resources/cost-calculator" className={chip}>
              Cost calculator
            </Link>
          </nav>
        </div>
      </section>

      <div className="container-x space-y-20 pb-20 pt-16 md:space-y-28 md:pb-28 md:pt-24 lg:space-y-32 lg:pb-32 lg:pt-28">
        {/* White papers */}
        <section>
          <SectionHead id="white-papers" label="White papers" />
          {/* The lead paper: picture and words side by side, on the 12-column grid. */}
          <Link href={`/resources/whitepapers/${featured.slug}`} className="group grid-12 mb-12 items-center border-b border-black/10 pb-12 md:mb-14 md:pb-14">
            <div className="tile relative aspect-[3/2] lg:col-span-7">
              <Image src={whitepaperImage(featured.slug)} alt="" fill className="tile-img object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 1024px) 58vw, 100vw" />
            </div>
            <div className="lg:col-span-5 lg:pl-4">
              <p className="eyebrow">{brand(featured.category)}</p>
              <h3 className="mt-4 font-display text-[clamp(1.875rem,3.3vw,3rem)] font-medium leading-[1.05] tracking-[-0.025em] text-q-ink transition-colors group-hover:text-q-brand-deep">{brand(featured.title)}</h3>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-q-gray-700">{brand(featured.standfirst.slice(0, 220))}…</p>
              <span className="btn-primary mt-8 w-fit">
                Read & download <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
          {/* Every row closes: wide cards (picture beside the words) take up the slack. */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {papers.map((paper, index) => (
              <StoryCard
                key={paper.slug}
                href={`/resources/whitepapers/${paper.slug}`}
                image={whitepaperImage(paper.slug)}
                kicker={paper.category}
                title={paper.title}
                cta="Read & download"
                wide={wide[index]}
                flip={lgWide.length > 1 && index === lgWide[lgWide.length - 1]}
              />
            ))}
          </div>
        </section>

        {/* Cost calculator: words on the left, the glass on the right, one tile. */}
        <Link href="/resources/cost-calculator" className={`${tile} grid lg:grid-cols-12`}>
          <div className="flex flex-col justify-center px-7 py-10 sm:px-10 lg:col-span-8 lg:px-14 lg:py-16">
            <p className="eyebrow mb-4">Illustrative cost calculator</p>
            <h2 className="h-section">Where <QBricksText /> takes cost out</h2>
            <p className="lede mt-5 max-w-xl">
              Model the saving on your own numbers across the four cost lines an organisation carries to keep data fit for use.
            </p>
            <span className={`${tileLink} mt-9`}>
              Open the calculator <ArrowRight className={tileArrow} />
            </span>
          </div>
          <div className="relative hidden min-h-[340px] overflow-hidden lg:col-span-4 lg:block">
            <Image src={whitepaperImage("cfo-compute-cost")} alt="" fill className="tile-img object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="40vw" />
          </div>
        </Link>

        {/* Watch: the poster carries the weight, the words sit beside it on the page. */}
        <section>
          <SectionHead id="watch" label="Watch" />
          <div className="grid gap-6">
            {videos.map((v) => (
              <Link key={v.href} href={v.href} className="group grid-12 items-center">
                <div className="tile relative aspect-video lg:col-span-7">
                  <Image src={v.poster} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 1024px) 58vw, 100vw" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-q-brand text-white transition-colors duration-300 group-hover:bg-q-brand-deep lg:h-20 lg:w-20">
                      <Play className="ml-1 h-6 w-6 fill-current lg:h-7 lg:w-7" />
                    </span>
                  </span>
                </div>
                <div className="lg:col-span-4 lg:col-start-9">
                  <span className="mark mb-6" aria-hidden="true" />
                  <h3 className="h-sub transition-colors group-hover:text-q-brand-deep">{v.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-q-gray-700">{v.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Insights */}
        <section>
          <SectionHead id="insights" label="Insights" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {insights.map((item) => (
              <StoryCard key={item.slug} href={`/resources/insights/${item.slug}`} image={insightImage(item.slug)} kicker={item.category} title={item.title} cta="Read the insight" />
            ))}
          </div>
        </section>
      </div>

      {/* Capability overviews: the page's one grey band; an open hairline grid, no outer box, outer columns flush with the heading. */}
      <section className="band-panel section-y">
        <div className="container-x">
          <SectionHead id="capability-overviews" label="Capability overviews" />
          <div className="grid gap-px overflow-hidden bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
            {capabilityOverviews.map((item) => (
              <Link key={item.partner} href={item.href} className="group flex h-full flex-col bg-q-panel py-8 sm:px-8 sm:odd:pl-0 sm:even:pr-0 lg:px-10 lg:py-10 lg:odd:pl-10 lg:even:pr-10 lg:[&:nth-child(3n+1)]:!pl-0 lg:[&:nth-child(3n)]:!pr-0">
                <div className="flex h-12 items-center">
                  <Image src={item.logo} alt={item.partner} width={320} height={40} className="h-8 w-auto max-w-[70%] object-contain object-left" />
                </div>
                <h3 className="h-card mt-8 transition-colors group-hover:text-q-brand-deep">Trusted data for {item.partner}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-q-gray-700">{brand(item.text)}</p>
                <span className={`${tileLink} mt-7`}>
                  Read the overview <ArrowRight className={tileArrow} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container-x pb-20 pt-20 md:pb-28 md:pt-28 lg:pb-32 lg:pt-32">
        {/* FAQ: heading to the left, hairline rows to the right. */}
        <section className="grid-12 gap-y-8">
          <div id="faq" className="scroll-mt-28 lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <span className="mark mb-6" aria-hidden="true" />
              <h2 className="h-section">FAQ</h2>
            </div>
          </div>
          <div className="divide-y divide-black/10 border-y border-black/10 lg:col-span-8">
            {faqs.map(({ id, question, answer }) => (
              <details key={id} id={id} className="group scroll-mt-28 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-medium leading-snug tracking-tight text-q-ink transition-colors hover:text-q-brand-deep md:py-7 md:text-2xl">
                  <span>{brand(question)}</span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-q-brand-deep transition-colors duration-300 group-hover:border-black/25 group-open:border-q-brand group-open:bg-q-brand group-open:text-white">
                    <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-8 pr-4 text-[17px] leading-relaxed text-q-gray-700 md:pb-9">{brand(answer)}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-20 text-center md:mt-28 lg:mt-32">
          <Link href="/contact" className="btn-primary group">
            Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </main>
  );
}
