import { brand } from "@/components/ui/QBricksText";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { insights, insightImage } from "../data";
import { ClosingCta } from "@/components/sections/ClosingCta";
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

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = insights.find((entry) => entry.slug === slug);
  if (!insight) notFound();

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
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-q-gray-700 sm:text-xl md:mt-7">{brand(insight.standfirst)}</p>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-black/[0.06] bg-white">
              <Image src={insightImage(insight.slug)} alt="" fill priority className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      {/* The article: one readable column, each section opened by a hairline. */}
      <section className="section-y-sm bg-white">
        <div className="container-x">
          <div className="max-w-3xl">
            {insight.sections.map((section) => (
              <div key={section.heading} className="border-t border-black/10 py-10 first:border-t-0 first:pt-0 md:py-12">
                <h2 className="h-sub">{brand(section.heading)}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="mt-5 text-[17px] leading-relaxed text-q-gray-700 sm:text-lg">
                    {brand(paragraph)}
                  </p>
                ))}
              </div>
            ))}

            {/* The takeaway: large light type between two hairlines, no box. */}
            <div className="border-y border-black/10 py-10 md:py-14">
              <p className="eyebrow">The takeaway</p>
              <p className="mt-4 text-balance font-display text-[clamp(1.5rem,2.8vw,2.25rem)] font-normal leading-[1.15] tracking-[-0.02em] text-q-ink">{brand(insight.takeaway)}</p>
            </div>

            <p className="mt-10">
              <Link href="/resources" className="inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline">
                Browse all resources <ArrowRight className="h-4 w-4" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
