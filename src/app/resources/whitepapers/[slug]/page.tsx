import { brand } from "@/components/ui/QBricksText";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { whitepaperImage, whitepapers } from "../data";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { clip, pageMeta } from "@/lib/seo";
import { CTA } from "@/lib/story";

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

function DownloadButton({ href, large = false }: { href: string; large?: boolean }) {
  return (
    <a
      href={href}
      download
      className={`group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-q-brand font-black text-white transition-all hover:-translate-y-0.5 hover:bg-q-brand-ember ${large ? "px-8 py-4 text-base" : "px-7 py-3.5 text-sm"}`}
    >
      <Download className={`transition-transform group-hover:translate-y-0.5 ${large ? "h-5 w-5" : "h-4 w-4"}`} />
      Download the white paper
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
      <section className="relative overflow-hidden border-b border-black/5 pb-20 page-hero">

        <div className="container-x relative z-10">
          <Link href="/resources" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-q-gray-600 transition-colors hover:text-q-ink">
            <ArrowLeft className="h-4 w-4" /> Resources
            <span className="text-q-gray-500">/</span>
            <span className="text-q-gray-700">White paper</span>
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <h1 className="h-section font-black tracking-tight text-q-ink">
                {brand(paper.title)}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-q-gray-700">{brand(paper.standfirst)}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <DownloadButton href={paper.pdf} />
                <Link href={CTA.href} className="btn-secondary shrink-0 whitespace-nowrap">
                  {CTA.label} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] border border-black/[0.06] bg-white shadow-[0_40px_100px_rgba(0,0,0,0.08)]">
              <Image src={whitepaperImage(paper.slug)} alt="" fill priority className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </div>

          {/* Stats band */}
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {paper.stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-black/10 bg-black/[0.035] p-6 backdrop-blur-xl">
                <p className="text-4xl font-black tracking-tight text-q-brand-ember">{brand(stat.value)}</p>
                <p className="mt-2 leading-relaxed text-q-gray-600">{brand(stat.label)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbered points */}
      <section className="relative overflow-hidden bg-white pb-16 pt-12 md:pb-24 md:pt-14 lg:pb-32 lg:pt-16">
        <div className="container-x relative z-10">
          <h2 className="h-section max-w-3xl">
            {brand(paper.pointsTitle)}
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {paper.points.map((point, index) => (
              <div key={point.title} className="rounded-3xl border border-black/10 bg-gradient-to-b from-black/[0.05] to-black/[0.01] p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-q-brand/30">
                <p className="text-3xl font-black text-q-brand-ember">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-black text-q-ink">{brand(point.title)}</h3>
                <p className="mt-2.5 leading-relaxed text-q-gray-600">{brand(point.text)}</p>
              </div>
            ))}
          </div>

          {/* Solution */}
          <div className="relative mt-16 overflow-hidden rounded-[2rem] border border-q-brand/25 bg-white p-8 md:p-12">
            <div className="relative max-w-4xl">
              <h2 className="h-sub">
                {brand(paper.solutionTitle)}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-q-gray-700">{brand(paper.solutionText)}</p>
            </div>
          </div>

          {/* Pull quote and download */}
          <div className="mt-16 text-center">
            <p className="mx-auto max-w-4xl h-sub">
              “{paper.quote}”
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-6 sm:flex-row">
              <DownloadButton href={paper.pdf} large />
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
