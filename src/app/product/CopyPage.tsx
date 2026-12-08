import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { CTA, SECONDARY_CTA } from "@/lib/story";

export type CopySection = {
  id: string;
  label: string;
  headline: string;
  subhead: string;
  intro: string;
  /** Pages that go deeper on this section. */
  more?: { label: string; href: string }[];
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
          {/* Text beside an image tile, as "Nothing to rip out" on the homepage. */}
          <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-center lg:py-6">
              <div>
                <p className="eyebrow mb-3">Where it fits</p>
                <h2 className="h-section">{brand(content.introHeading)}</h2>
              </div>
              <div className="mt-6 lg:mt-8">
                <p className="font-display text-[1.375rem] font-normal leading-snug tracking-tight text-q-ink md:text-2xl">{brand(content.subhead)}</p>
                <p className="mt-6 border-t border-black/10 pt-6 text-lg leading-relaxed text-q-gray-700">{brand(content.intro)}</p>
              </div>
            </div>
            <Reveal className="tile relative min-h-[15rem] sm:min-h-[20rem] lg:min-h-[32rem]">
              <Image
                src="/assets/brand/section-features.webp"
                alt="Clear and red glass tiles of different sizes laid out in diagonal rows"
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="tile-img object-cover object-right"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* One section per item */}
      {content.sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className={`scroll-mt-28 bg-white ${index === 0 ? "pt-14 md:pt-20 lg:pt-24" : "pt-4 lg:pt-5"} ${index === content.sections.length - 1 ? "pb-14 md:pb-20 lg:pb-24" : ""}`}
        >
          <div className="container-x">
            <Reveal className="tile grid gap-8 px-6 py-8 sm:px-9 sm:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-12 lg:py-12">
              <div>
                <p className="font-display text-[4rem] font-light leading-none tracking-[-0.04em] text-q-brand-ember md:text-[5.5rem] lg:text-[6.5rem]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="eyebrow mb-3 mt-6 md:mt-8">{brand(section.label)}</p>
                <h2 className="h-sub max-w-md">{brand(section.headline)}</h2>
              </div>
              <div className="lg:mt-3">
                <p className="border-t border-black/10 pt-6 font-display text-xl font-normal leading-snug tracking-tight text-q-ink md:text-[1.375rem]">{brand(section.subhead)}</p>
                <p className="mt-5 text-lg leading-relaxed text-q-gray-700">{brand(section.intro)}</p>
                {section.more && (
                  <p className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
                    {section.more.map((link) => (
                      <Link key={link.href} href={link.href} className={textLink}>
                        {link.label} <ArrowRight className="h-4 w-4" />
                      </Link>
                    ))}
                  </p>
                )}
                {/* Onward: the sibling page and the way back to the main story, under the last section's copy */}
                {index === content.sections.length - 1 && (
                  <p className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-8">
                    <Link href={content.next.href} className={textLink}>
                      {content.next.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link href="/product#on-the-data" className={textLink}>
                      See how it works <ArrowRight className="h-4 w-4" />
                    </Link>
                  </p>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <ClosingCta secondary />
    </main>
  );
}
