import { brand } from "@/components/ui/QBricksText";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { whitepaperImage, whitepapers } from "../data";
import { Reveal } from "@/components/ui/Reveal";
import { inlineLink } from "@/components/ui/rich";
import { clip, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return whitepapers.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paper = whitepapers.find((entry) => entry.slug === slug);
  if (!paper) return {};
  return pageMeta({
    title: paper.title,
    description: clip(paper.standfirst),
    path: `/resources/whitepapers/${slug}`,
    type: "article",
  });
}

// Site rule: the first mention on the page of a product topic links to its page (words unchanged).
const topicLinks: [RegExp, string][] = [
  [/Agentic Crew/, "/product/agents/agentic-crew"],
  [/bring(?:ing)? your own model/i, "/product/bring-your-own-model"],
  [/built-in (?:ML )?models?/i, "/product/ml-models"],
  [/\bstreaming\b|incremental views?/i, "/product/streaming-data"],
  [/local compute/i, "/product/bring-your-own-cloud"],
];

function firstMentionLinker() {
  const used = new Set<string>();
  return function linked(text: string): ReactNode {
    const out: ReactNode[] = [];
    let rest = text;
    for (;;) {
      let best: { index: number; length: number; href: string } | null = null;
      for (const [pattern, href] of topicLinks) {
        if (used.has(href)) continue;
        const match = pattern.exec(rest);
        if (match && (!best || match.index < best.index)) best = { index: match.index, length: match[0].length, href };
      }
      if (!best) break;
      used.add(best.href);
      out.push(<Fragment key={out.length}>{brand(rest.slice(0, best.index))}</Fragment>);
      out.push(
        <Link key={out.length} href={best.href} className={inlineLink}>
          {rest.slice(best.index, best.index + best.length)}
        </Link>,
      );
      rest = rest.slice(best.index + best.length);
    }
    if (!out.length) return brand(text);
    out.push(<Fragment key={out.length}>{brand(rest)}</Fragment>);
    return out;
  };
}

function DownloadButton({ href }: { href: string }) {
  return (
    <a href={href} download className="btn-primary group w-full shrink-0 whitespace-nowrap sm:w-auto">
      Download the white paper
      <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
    </a>
  );
}

export default async function WhitepaperPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paper = whitepapers.find((entry) => entry.slug === slug);
  if (!paper) notFound();
  const linked = firstMentionLinker();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: paper.title,
    description: paper.standfirst,
    author: { "@type": "Organization", name: "QBricks" },
    publisher: { "@type": "Organization", name: "Infinium Consulting B.V." },
  };

  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      {/* Hero: the article archetype, words left and the paper's picture right. */}
      <section className="page-hero pb-16 md:pb-20 lg:pb-24">
        <div className="container-x">
          <Link href="/resources" className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-q-gray-600 transition-colors hover:text-q-ink md:mb-10">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Resources
            <span className="text-q-gray-600">/</span>
            <span className="text-q-gray-700">White paper</span>
          </Link>

          <div className="grid-12 items-center gap-y-10">
            <div className="lg:col-span-6">
              <h1 className="h-section font-medium text-balance">{brand(paper.title)}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-q-gray-700 md:mt-7">{linked(paper.standfirst)}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <DownloadButton href={paper.pdf} />
                <Link href="/contact" className="btn-secondary group">
                  Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="tile relative aspect-[3/2] lg:col-span-6">
              <Image src={whitepaperImage(paper.slug)} alt="" fill priority className="tile-img object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </div>

          {/* The paper's figures: stat-size numbers on hairlines with the red index mark, no boxes.
              Below lg each figure sits beside its label, so long figures never squeeze. */}
          <div className="mt-16 grid gap-y-8 md:mt-20 lg:mt-24 lg:grid-cols-3 lg:gap-x-10">
            {paper.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.08} className="h-full">
                <div className="rule-top h-full pt-7 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-baseline md:gap-x-8 lg:block">
                  <p className="stat">{brand(stat.value)}</p>
                  <p className="mt-4 max-w-sm leading-relaxed text-q-gray-700 md:mt-0 lg:mt-5">{linked(stat.label)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Numbered points: a ruled list, numeral, title and text on one baseline. */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <h2 className="h-section max-w-4xl">{brand(paper.pointsTitle)}</h2>
          <ol className="mt-12 border-b border-black/10 md:mt-16">
            {paper.points.map((point, index) => (
              <li key={point.title} className="border-t border-black/10">
                <Reveal delay={0.04} className="grid-12 gap-y-3 py-8 lg:items-baseline lg:py-10">
                  <p className="font-display text-[3rem] font-light leading-none tracking-[-0.04em] text-q-brand-ember lg:col-span-2">
                    0{index + 1}
                  </p>
                  <h3 className="h-card mt-2 lg:col-span-4 lg:mt-0 lg:pr-4">{brand(point.title)}</h3>
                  <p className="max-w-[42rem] leading-relaxed text-q-gray-700 lg:col-span-6 lg:text-[1.0625rem]">{linked(point.text)}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          {/* Solution: the page's one tile, heading left and the argument right. */}
          <div className="tile mt-16 px-7 py-10 sm:px-10 md:mt-20 lg:px-14 lg:py-16">
            <div className="grid-12 gap-y-6">
              <div className="lg:col-span-5">
                <span className="mark mb-6" aria-hidden="true" />
                <h2 className="h-sub">{brand(paper.solutionTitle)}</h2>
              </div>
              <p className="max-w-3xl text-base leading-relaxed text-q-gray-700 sm:text-lg lg:col-span-6 lg:col-start-7">{linked(paper.solutionText)}</p>
            </div>
          </div>

          {/* Pull quote and download, anchored on a hairline with the red mark at its centre. */}
          <div className="relative mt-16 border-t border-black/10 pt-14 text-center md:mt-24 md:pt-20">
            <span className="absolute -top-px left-1/2 h-[2px] w-10 -translate-x-1/2 bg-q-brand" aria-hidden="true" />
            <p className="mx-auto max-w-4xl font-display text-[clamp(1.75rem,3.4vw,3rem)] font-normal leading-[1.1] tracking-[-0.025em] text-q-ink [text-wrap:balance]">
              “{paper.quote}”
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <DownloadButton href={paper.pdf} />
              <Link href="/resources" className="btn-secondary">
                More resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
