import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { brand } from "@/components/ui/QBricksText";
import { CTA, SECONDARY_CTA } from "@/lib/story";

export type CopySection = {
  id: string;
  label: string;
  headline: string;
  subhead: string;
  intro: string;
};

export type CopyPageContent = {
  crumb: string;
  image: string;
  headline: string;
  /** Hero lead: what QBricks is in one line, then what this page adds. */
  placing: string;
  /** Heading of the first section, which carries David's subhead and intro. */
  introHeading: string;
  subhead: string;
  intro: string;
  sections: CopySection[];
  next: { label: string; href: string };
};

/* Shared layout for the product sub-pages written by David (Machine learning, Agents):
   a hero that places the page in the story, his intro, then one section per item in his copy. */

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export function CopyPage({ content }: { content: CopyPageContent }) {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5 page-hero pb-[max(22vw,172px)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src={content.image} alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>
        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">
            <Link href="/product" className="hover:underline">
              How it works
            </Link>{" "}
            · {content.crumb}
          </p>
          <h1 className="h-display mx-auto max-w-5xl">{brand(content.headline)}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl md:text-2xl">{brand(content.placing)}</p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link href={CTA.href} className="btn-primary group">
              {CTA.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href={SECONDARY_CTA.href} className="btn-secondary">
              {SECONDARY_CTA.label}
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="border-b border-black/5 bg-white section-y-sm">
        <div className="container-x">
          {/* Same two columns as the sections below, so the left edge does not jump. */}
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Where it fits</p>
              <h2 className="h-sub max-w-md">{brand(content.introHeading)}</h2>
            </div>
            <div className="lg:pt-1">
              <p className="text-lg font-semibold leading-relaxed text-q-ink">{brand(content.subhead)}</p>
              <p className="mt-4 text-lg leading-relaxed text-q-gray-700">{brand(content.intro)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* One section per item */}
      {content.sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className={`scroll-mt-28 bg-white section-y-sm ${index === content.sections.length - 1 ? "" : "border-b border-black/5"}`}
        >
          <div className="container-x">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div>
                <p className="eyebrow mb-3">
                  {String(index + 1).padStart(2, "0")} · {brand(section.label)}
                </p>
                <h2 className="h-sub">{brand(section.headline)}</h2>
                <p className="mt-5 leading-relaxed text-q-gray-600">{brand(section.subhead)}</p>
              </div>
              <div className="lg:pt-1">
                <p className="text-lg leading-relaxed text-q-gray-700">{brand(section.intro)}</p>
                {/* Onward: the sibling page and the way back to the main story, under the last section's copy */}
                {index === content.sections.length - 1 && (
                  <p className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-8">
                    <Link href={content.next.href} className={textLink}>
                      {content.next.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link href="/product#on-the-data" className={textLink}>
                      See how it works <ArrowRight className="h-4 w-4" />
                    </Link>
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      <ClosingCta secondary />
    </main>
  );
}
