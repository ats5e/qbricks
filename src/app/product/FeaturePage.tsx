import { Fragment, type ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/lib/story";
import { CLEAR_PILLARS, featureBySlug, featureHref, type Feature, type FeatureBlock, type FeatureLink } from "./features";

/* Shared layout for the product pages in features.ts: a hero, then the page's blocks in order
   (numbered steps, measured figures, hairline points, before and after), then where to go next. */

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";
const inlineLink = "font-medium text-q-brand-deep underline decoration-q-brand/30 underline-offset-4 transition-colors hover:decoration-q-brand";
const numeral = "font-display font-light leading-none tracking-[-0.04em] text-q-brand-ember";
const card = "rounded-[1.25rem] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_24px_-12px_rgba(0,0,0,0.12)]";

/** Text with the word mark and inline links written as [label](/path). */
export function rich(text: string): ReactNode {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return <Fragment key={i}>{brand(part)}</Fragment>;
    return (
      <Link key={i} href={link[2]} className={inlineLink}>
        {brand(link[1])}
      </Link>
    );
  });
}

const two = (n: number) => String(n + 1).padStart(2, "0");

function Links({ links }: { links?: FeatureLink[] }) {
  if (!links?.length) return null;
  return (
    <p className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className={textLink}>
          {link.label} <ArrowRight className="h-4 w-4" />
        </Link>
      ))}
    </p>
  );
}

function Header({ eyebrow, heading, lead }: { eyebrow?: string; heading: string; lead?: string }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
      <div>
        {eyebrow && <p className="eyebrow mb-3">{brand(eyebrow)}</p>}
        <h2 className="h-section">{brand(heading)}</h2>
      </div>
      {lead && <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">{rich(lead)}</p>}
    </div>
  );
}

function Block({ block }: { block: FeatureBlock }) {
  switch (block.kind) {
    case "pillars":
      return (
        <section className="section-y-sm border-t border-black/5 bg-white">
          <div className="container-x">
            <Header eyebrow={block.eyebrow} heading={block.heading} />
            <ol className="mt-10 border-t border-black/10 lg:mt-14">
              {CLEAR_PILLARS.map((pillar) => (
                <li key={pillar.letter} className="border-b border-black/10">
                  <Reveal className="grid gap-x-10 gap-y-5 py-9 lg:grid-cols-[7.5rem_0.9fr_1.1fr] lg:py-12">
                    <p className={`${numeral} text-[5rem] lg:text-[7rem]`} aria-hidden="true">
                      {pillar.letter}
                    </p>
                    <div>
                      <p className="eyebrow mb-3">{pillar.name}</p>
                      <h3 className="h-sub max-w-md">{pillar.heading}</h3>
                    </div>
                    <div className="lg:pt-1">
                      <p className="text-lg leading-relaxed text-q-gray-700">{rich(pillar.text)}</p>
                      <Links links={pillar.links} />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case "steps":
      return (
        <section className="section-y-sm border-t border-black/5 bg-white">
          <div className="container-x">
            <div className="tile px-5 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-14">
              <Header eyebrow={block.eyebrow} heading={block.heading} lead={block.lead} />
              <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-12 lg:gap-5 xl:grid-cols-4">
                {block.steps.map((step, index) => (
                  <li key={step.title}>
                    <Reveal delay={index * 0.08} className={`${card} h-full px-6 py-7 lg:px-7 lg:py-8`}>
                      <p className={`${numeral} text-[3rem] lg:text-[3.5rem]`} aria-hidden="true">
                        {two(index)}
                      </p>
                      <h3 className="mt-6 font-display text-xl font-medium leading-snug tracking-tight text-q-ink lg:text-[1.375rem]">{brand(step.title)}</h3>
                      <p className="mt-2 leading-relaxed text-q-gray-700">{rich(step.text)}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
              {block.note && <p className="mt-7 max-w-3xl text-sm leading-relaxed text-q-gray-600">{rich(block.note)}</p>}
            </div>
          </div>
        </section>
      );

    case "points":
      return (
        <section className="section-y-sm border-t border-black/5 bg-white">
          <div className="container-x">
            <ol className="border-t border-black/10">
              {block.items.map((item, index) => (
                <li key={item.label} className="border-b border-black/10">
                  <Reveal className="grid gap-x-10 gap-y-5 py-9 lg:grid-cols-[0.5fr_1fr_1.15fr] lg:py-12">
                    <div className="flex items-baseline gap-4 lg:block">
                      <p className={`${numeral} text-[3rem] lg:text-[4rem]`} aria-hidden="true">
                        {two(index)}
                      </p>
                      <p className="eyebrow lg:mt-5">{brand(item.label)}</p>
                    </div>
                    <h2 className="h-sub max-w-lg">{brand(item.heading)}</h2>
                    <div className="lg:pt-1.5">
                      <p className="text-lg leading-relaxed text-q-gray-700">{rich(item.text)}</p>
                      <Links links={item.links} />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case "cards": {
      const count = block.items.length;
      const grid = count === 5 ? "sm:grid-cols-2 lg:grid-cols-6" : count === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3";
      return (
        <section className="section-y-sm border-t border-black/5 bg-white">
          <div className="container-x">
            <Header eyebrow={block.eyebrow} heading={block.heading} lead={block.lead} />
            <ol className={`mt-10 grid gap-4 lg:mt-14 lg:gap-5 ${grid}`}>
              {block.items.map((item, index) => (
                <li key={item.title} className={count === 5 ? (index < 2 ? "lg:col-span-3" : "lg:col-span-2") : undefined}>
                  <Reveal delay={(index % 4) * 0.06} className="tile h-full px-6 py-7 sm:px-8 sm:py-9">
                    <p className={`${numeral} text-[2.5rem] lg:text-[3rem]`} aria-hidden="true">
                      {two(index)}
                    </p>
                    <h3 className="mt-6 font-display text-[1.375rem] font-medium leading-snug tracking-tight text-q-ink lg:text-2xl">{brand(item.title)}</h3>
                    <p className="mt-3 leading-relaxed text-q-gray-700">{rich(item.text)}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    }

    case "compare":
      return (
        <section className="section-y-sm border-t border-black/5 bg-white">
          <div className="container-x">
            <div className="tile px-5 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-14">
              <Header eyebrow={block.eyebrow} heading={block.heading} />
              <div className="mt-8 hidden grid-cols-[1fr_2.5rem_1.15fr] gap-5 border-b border-black/10 pb-4 text-sm text-q-gray-600 md:grid lg:mt-12" aria-hidden="true">
                <p>Today</p>
                <span />
                <p className="pl-6">{brand("With QBricks")}</p>
              </div>
              <ul className="mt-6 space-y-6 md:mt-5 md:space-y-3">
                {block.rows.map(([before, after]) => {
                  const cut = after.indexOf(": ");
                  return (
                    <li key={before}>
                      <Reveal className="grid items-center gap-2 md:grid-cols-[1fr_2.5rem_1.15fr] md:gap-5">
                        <p className="text-lg leading-snug text-q-gray-600">
                          <span className="mb-1 block text-sm text-q-gray-500 md:sr-only">Today</span>
                          {before}
                        </p>
                        <span className="text-q-brand-ember" aria-hidden="true">
                          <ArrowDown className="h-4 w-4 md:hidden" />
                          <ArrowRight className="mx-auto hidden h-5 w-5 md:block" />
                        </span>
                        <p className={`${card} px-5 py-4 text-lg leading-snug text-q-ink lg:px-6 lg:py-5`}>
                          <span className="mb-1 block text-sm text-q-gray-500 md:sr-only">{brand("With QBricks")}</span>
                          {cut > 0 ? (
                            <>
                              <strong className="font-semibold">{after.slice(0, cut)}.</strong> {after.charAt(cut + 2).toUpperCase() + after.slice(cut + 3)}
                            </>
                          ) : (
                            <span className="font-medium">{after}</span>
                          )}
                        </p>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      );

    case "stats":
      return (
        <section className="section-y-sm border-t border-black/5 bg-white">
          <div className="container-x">
            <Header eyebrow={block.eyebrow} heading={block.heading} lead={block.lead} />
            <ol className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3 lg:gap-5">
              {block.items.map((item, index) => (
                <li key={item.label}>
                  <Reveal delay={index * 0.08} className="tile flex h-full flex-col px-6 py-8 sm:px-9 sm:py-10">
                    <p className="text-q-gray-600">
                      <span className="text-q-brand-deep">{two(index)}</span> · {item.label}
                    </p>
                    <p className="mt-8 font-display text-[clamp(3rem,4.4vw,4.25rem)] font-light leading-[0.95] tracking-[-0.04em] text-q-ink lg:mt-12">{item.value}</p>
                    <p className="mt-2 font-display text-xl tracking-tight text-q-brand-deep">{item.unit}</p>
                    <p className="mt-6 border-t border-black/10 pt-6 leading-relaxed text-q-gray-700">{rich(item.text)}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            <p className="mt-7 max-w-3xl text-sm leading-relaxed text-q-gray-600">{rich(block.caveat)}</p>
            <details className="group mt-5 max-w-4xl border-y border-black/10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-medium tracking-tight text-q-ink [&::-webkit-details-marker]:hidden">
                {block.detail.summary}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-q-panel text-q-brand-deep transition-transform group-open:rotate-180" aria-hidden="true">
                  <ArrowDown className="h-4 w-4" />
                </span>
              </summary>
              <div className="space-y-4 pb-6 text-[0.95rem] leading-relaxed text-q-gray-700">
                {block.detail.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{rich(paragraph)}</p>
                ))}
              </div>
            </details>
          </div>
        </section>
      );

    case "table":
      return (
        <section className="section-y-sm border-t border-black/5 bg-white">
          <div className="container-x">
            <Header eyebrow={block.eyebrow} heading={block.heading} />
            {/* Wide screens: a table. */}
            <div className="mt-14 hidden lg:block">
              <table className="w-full table-fixed border-collapse text-left">
                <thead>
                  <tr className="border-b border-black/15 text-sm text-q-gray-600">
                    {block.head.map((cell, i) => (
                      <th key={cell} scope="col" className={`pb-4 pr-8 font-normal ${i === 0 ? "w-[24%]" : "w-[38%]"}`}>
                        {brand(cell)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-black/10 align-top">
                      <th scope="row" className="py-8 pr-8 font-display text-2xl font-medium tracking-tight text-q-ink">
                        {row[0]}
                      </th>
                      <td className="py-8 pr-8 text-lg leading-snug text-q-gray-600">{row[1]}</td>
                      <td className="py-8 text-lg leading-snug text-q-ink">{rich(row[2])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Phones and tablets: one panel per stage. */}
            <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:hidden">
              {block.rows.map((row) => (
                <li key={row[0]} className="tile px-6 py-7">
                  <h3 className="font-display text-2xl font-medium tracking-tight text-q-ink">{row[0]}</h3>
                  <dl className="mt-5 space-y-4">
                    {[1, 2].map((i) => (
                      <div key={i} className="border-t border-black/10 pt-4">
                        <dt className="text-sm text-q-gray-600">{brand(block.head[i])}</dt>
                        <dd className={`mt-1 leading-snug ${i === 2 ? "text-q-ink" : "text-q-gray-700"}`}>{row[i]}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "note":
      return (
        <div className="bg-white">
          <div className="container-x -mt-4 pb-12 sm:-mt-6 sm:pb-16 lg:-mt-12 lg:pb-24">
            <p className="max-w-4xl text-sm leading-relaxed text-q-gray-600">{rich(block.text)}</p>
          </div>
        </div>
      );
  }
}

export function FeaturePage({ feature }: { feature: Feature }) {
  const long = feature.headline.length > 44;
  const related = feature.related.map(featureBySlug).filter((item): item is Feature => Boolean(item));

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="page-hero relative overflow-hidden pb-[max(22vw,172px)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src={feature.image} alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>
        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">
            <Link href="/product" className="hover:underline">
              How it works
            </Link>{" "}
            · {feature.name}
          </p>
          <h1 className={`h-display mx-auto text-balance ${long ? "max-w-6xl !text-[clamp(2.125rem,4.7vw,4.5rem)] !leading-[1]" : "max-w-5xl"}`}>{brand(feature.headline)}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl">{rich(feature.lead)}</p>
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-2" aria-label="What this page is about">
            {feature.tags.map((tag) => (
              <li key={tag} className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-sm text-q-gray-700">
                <span className="h-1.5 w-1.5 rounded-full bg-q-brand" aria-hidden="true" />
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col items-stretch justify-center sm:flex-row sm:items-center">
            <Link href={CTA.href} className="btn-primary group">
              {CTA.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          {feature.heroLinks && (
            <p className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
              {feature.heroLinks.map((link) => (
                <Link key={link.href} href={link.href} className={textLink}>
                  <span>{brand(link.label)}</span> <ArrowRight className="h-4 w-4" />
                </Link>
              ))}
            </p>
          )}
        </div>
      </section>

      {feature.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}

      {/* Where to go next */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-3">Keep reading</p>
              <h2 className="h-section">Related pages.</h2>
            </div>
            <Link href="/product#explore" className={textLink}>
              See everything in the product <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-12 lg:gap-5">
            {related.map((item, index) => (
              <li key={item.slug}>
                <Reveal delay={index * 0.06} className="h-full">
                  <Link href={featureHref(item.slug)} className="tile group flex h-full flex-col px-6 py-7 transition-colors hover:bg-q-panel-hover sm:px-8 sm:py-9">
                    <h3 className="font-display text-2xl font-medium leading-tight tracking-tight text-q-ink lg:text-[1.75rem]">{item.name}</h3>
                    <p className="mb-7 mt-3 leading-relaxed text-q-gray-700">{item.summary}</p>
                    <span className="mt-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-q-brand-deep transition-transform group-hover:translate-x-1" aria-hidden="true">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
