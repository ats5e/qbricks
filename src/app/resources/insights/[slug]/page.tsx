import { brand } from "@/components/ui/QBricksText";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import { insights, insightImage } from "../data";
import { Reveal } from "@/components/ui/Reveal";
import { inlineLink } from "@/components/ui/rich";
import { clip, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = insights.find((entry) => entry.slug === slug);
  if (!insight) return {};
  return pageMeta({
    title: insight.title,
    description: clip(insight.standfirst),
    path: `/resources/insights/${slug}`,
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

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = insights.find((entry) => entry.slug === slug);
  if (!insight) notFound();
  const linked = firstMentionLinker();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.standfirst,
    author: { "@type": "Organization", name: "QBricks" },
    publisher: { "@type": "Organization", name: "Infinium Consulting B.V." },
  };

  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <section className="page-hero border-b border-black/5 pb-16 md:pb-20 lg:pb-24">
        <div className="container-x">
          <Link href="/resources" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-q-gray-600 transition-colors hover:text-q-ink md:mb-10">
            <ArrowLeft className="h-4 w-4" /> Resources
            <span className="text-q-gray-500">/</span>
            <span className="text-q-gray-700">Insight</span>
          </Link>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="eyebrow mb-4">Insight · {insight.category}</p>
              <h1 className="h-section font-medium">{brand(insight.title)}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-q-gray-700 sm:text-xl md:mt-7">{linked(insight.standfirst)}</p>
            </div>
            <div className="tile relative aspect-[3/2]">
              <Image src={insightImage(insight.slug)} alt="" fill priority className="tile-img object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      {/* The article: one readable column, each section opened by a hairline. */}
      <section className="section-y-sm bg-white">
        <div className="container-x">
          {/* Section headings run the full width (site v2); the reading column stays narrow. */}
          <div>
            {insight.sections.map((section) => (
              <div key={section.heading} className="border-t border-black/10 py-10 first:border-t-0 first:pt-0 md:py-12">
                <h2 className="h-sub">{brand(section.heading)}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="mt-5 max-w-3xl text-[17px] leading-relaxed text-q-gray-700 sm:text-lg">
                    {linked(paragraph)}
                  </p>
                ))}
              </div>
            ))}

            {/* The takeaway: large light type on a tile. */}
            <Reveal className="tile max-w-3xl px-6 py-8 sm:px-9 sm:py-10 lg:px-10 lg:py-12">
              <p className="eyebrow">The takeaway</p>
              <p className="mt-4 text-balance font-display text-[clamp(1.5rem,2.8vw,2.25rem)] font-normal leading-[1.15] tracking-[-0.02em] text-q-ink">{linked(insight.takeaway)}</p>
            </Reveal>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className="btn-primary group">
                Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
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
