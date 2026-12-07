import { brand } from "@/components/ui/QBricksText";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { whitepaperImage, whitepapers } from "../data";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Reveal } from "@/components/ui/Reveal";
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

// The download is this page's primary action, in the standard button, top and bottom.
// "Request a demo" is carried by the closing block.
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
      {/* Hero */}
      <section className="page-hero border-b border-black/5 pb-16 md:pb-20 lg:pb-24">
        <div className="container-x">
          <Link href="/resources" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-q-gray-600 transition-colors hover:text-q-ink md:mb-10">
            <ArrowLeft className="h-4 w-4" /> Resources
            <span className="text-q-gray-500">/</span>
            <span className="text-q-gray-700">White paper</span>
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <h1 className="h-section font-medium">{brand(paper.title)}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-q-gray-700 md:mt-7">{brand(paper.standfirst)}</p>
              <div className="mt-8">
                <DownloadButton href={paper.pdf} />
              </div>
            </div>

            <div className="tile relative aspect-[3/2]">
              <Image src={whitepaperImage(paper.slug)} alt="" fill priority className="tile-img object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </div>

          {/* The paper's figures: large light numbers, one tile each, as in the homepage cost section. */}
          <div className="mt-14 grid gap-4 md:mt-16 lg:mt-20 lg:grid-cols-3 lg:gap-5">
            {paper.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.08}>
                <div className="tile h-full px-6 py-8 sm:px-9 sm:py-10 lg:px-8 xl:px-10">
                  <p className="font-display text-[3.25rem] font-light leading-none tracking-[-0.04em] text-q-brand-ember sm:text-[4rem] lg:text-[2.75rem] xl:text-[3.5rem]">{brand(stat.value)}</p>
                  <p className="mt-4 max-w-sm leading-relaxed text-q-gray-700 lg:mt-5">{brand(stat.label)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Numbered points: one tile each, the numeral in light Outfit, two columns from md. */}
      <section className="section-y-sm bg-white">
        <div className="container-x">
          <h2 className="h-section max-w-3xl">{brand(paper.pointsTitle)}</h2>
          <ol className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:gap-5">
            {paper.points.map((point, index) => (
              <li key={point.title}>
                <Reveal delay={(index % 2) * 0.08} className="tile h-full px-6 py-8 sm:px-9 sm:py-10 lg:px-10">
                  <p className="font-display text-[3.25rem] font-light leading-none tracking-tight text-q-brand-ember md:text-[4rem]" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-6 font-display text-2xl font-medium leading-snug tracking-tight text-q-ink">{brand(point.title)}</h3>
                  <p className="mt-2.5 leading-relaxed text-q-gray-700">{brand(point.text)}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          {/* Solution: heading to the left, the answer to the right, on one hairline. */}
          <div className="mt-12 grid gap-x-16 gap-y-5 border-t border-black/10 pt-10 md:mt-16 md:pt-14 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="h-sub">{brand(paper.solutionTitle)}</h2>
            <p className="max-w-3xl text-base leading-relaxed text-q-gray-700 sm:text-lg">{brand(paper.solutionText)}</p>
          </div>

          {/* Pull quote and download */}
          <div className="mt-14 border-t border-black/10 pt-14 text-center md:mt-20 md:pt-20">
            <p className="mx-auto max-w-4xl font-display text-[clamp(1.625rem,3.2vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-q-ink [text-wrap:balance]">
              “{paper.quote}”
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8">
              <DownloadButton href={paper.pdf} />
              <Link href="/resources" className="inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline">
                Browse all resources <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
