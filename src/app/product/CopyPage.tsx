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
  subhead: string;
  intro: string;
  sections: CopySection[];
  next: { label: string; href: string };
};

/* Shared layout for the product sub-pages written by David (Machine learning, Agents):
   a hero, the intro, then one section per item in his copy, as on /solutions/data-products. */

// Places both pages in the story (STRATEGY.md section 7).
const PLACING = "Something you can run on the data QBricks delivers, alongside the models and agent platforms you already use.";
export function CopyPage({ content }: { content: CopyPageContent }) {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5 page-hero pb-[22vw]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[19vw]" aria-hidden="true">
          <Image src={content.image} alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>
        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">
            <Link href="/product" className="hover:underline">
              How it works
            </Link>{" "}
            · {content.crumb}
          </p>
          <h1 className="h-display mx-auto max-w-5xl font-black tracking-tight text-q-ink">{brand(content.headline)}</h1>
          <p className="mx-auto mt-8 max-w-3xl text-xl leading-relaxed text-q-gray-700 [text-wrap:balance] md:text-2xl">{brand(content.subhead)}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href={CTA.href} className="btn-primary group">
              {CTA.label} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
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
          <p className="mx-auto max-w-4xl font-semibold leading-relaxed text-q-ink">{brand(PLACING)}</p>
          <p className="mx-auto mt-4 max-w-4xl text-lg leading-relaxed text-q-gray-700 md:text-xl">{brand(content.intro)}</p>
        </div>
      </section>

      {/* One section per item */}
      {content.sections.map((section, index) => (
        <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-black/5 bg-white section-y-sm">
          <div className="container-x">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div>
                <p className="eyebrow mb-3">
                  {String(index + 1).padStart(2, "0")} · {brand(section.label)}
                </p>
                <h2 className="h-sub">{brand(section.headline)}</h2>
                <p className="mt-5 leading-relaxed text-q-gray-600">{brand(section.subhead)}</p>
              </div>
              <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-1">{brand(section.intro)}</p>
            </div>
          </div>
        </section>
      ))}

      {/* Next: the sibling page, as a plain text link */}
      <section className="bg-white py-10">
        <div className="container-x">
          <Link
            href={content.next.href}
            className="inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline"
          >
            {content.next.label} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
