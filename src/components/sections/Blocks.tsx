import { Fragment, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { rich, stop } from "@/components/ui/rich";

/* Site v2 (December 2026) building blocks, in the redesign's look: white ground, soft grey tiles,
   Outfit headings, red numerals and arrow text links. Copy is passed in exactly as written;
   see rich() for the marks it understands ([label](/path), **bold**). */

export type LinkItem = { label: string; href: string };
export type Crumb = { label: string; href?: string };

export const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";
const numeral = "font-display font-light leading-none tracking-[-0.04em] text-q-brand-ember";
const card = "rounded-[1.25rem] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_24px_-12px_rgba(0,0,0,0.12)]";

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`section-y-sm scroll-mt-24 border-t border-black/5 bg-white ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function Links({ links, className = "mt-6" }: { links?: LinkItem[]; className?: string }) {
  if (!links?.length) return null;
  return (
    <p className={`${className} flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8`}>
      {links.map((link) => (
        <Link key={link.href + link.label} href={link.href} className={textLink}>
          <span>{brand(link.label)}</span> <ArrowRight className="h-4 w-4" />
        </Link>
      ))}
    </p>
  );
}

/** Eyebrow, a full-width section heading with the red full stop, and an optional intro. */
export function SectionHead({
  eyebrow,
  heading,
  intro,
  wideIntro = false,
  headingClass = "",
  noStop = false,
}: {
  eyebrow?: string;
  heading: string;
  intro?: ReactNode;
  wideIntro?: boolean;
  headingClass?: string;
  /** Comparison-list headings carry no red full stop (as in David's v2 preview). */
  noStop?: boolean;
}) {
  return (
    <Reveal>
      {eyebrow && <p className="eyebrow mb-3">{rich(eyebrow)}</p>}
      <h2 className={`h-section ${headingClass}`}>{noStop ? rich(heading) : stop(heading)}</h2>
      {intro && (
        <div className={`mt-6 text-lg leading-relaxed text-q-gray-700 lg:mt-8 ${wideIntro ? "" : "max-w-3xl"}`}>
          {typeof intro === "string" ? rich(intro) : intro}
        </div>
      )}
    </Reveal>
  );
}

/* ---------------------------------------------------------------- Hero */

export type BannerItem = { title: string; text: string; href?: string };

function Banner({ heading, items }: { heading?: string; items: BannerItem[] }) {
  return (
    <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[1.75rem] border border-black/[0.1] bg-white text-left shadow-[0_24px_48px_-32px_rgba(0,0,0,0.25)] lg:mt-14">
      {heading && (
        <p className="bg-q-ink px-6 py-4 text-center font-display text-lg font-medium tracking-tight text-white sm:text-xl">{brand(heading)}</p>
      )}
      <ul className="grid divide-y divide-black/10 md:grid-cols-3 md:divide-x md:divide-y-0">
        {items.map((item) => {
          const inner = (
            <>
              <span className="flex items-start justify-between gap-3">
                <span className="font-display text-xl font-medium leading-snug tracking-tight text-q-ink">{brand(item.title)}</span>
                {item.href && <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-q-brand-deep transition-transform group-hover:translate-x-1" aria-hidden="true" />}
              </span>
              <span className="mt-2 block text-[0.95rem] leading-relaxed text-q-gray-700">{brand(item.text)}</span>
            </>
          );
          return (
            <li key={item.title}>
              {item.href ? (
                <Link href={item.href} className="group block h-full px-6 py-6 transition-colors hover:bg-q-panel lg:px-7 lg:py-7">
                  {inner}
                </Link>
              ) : (
                <div className="h-full px-6 py-6 lg:px-7 lg:py-7">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Centred page hero: breadcrumb eyebrow, H1, a sub paragraph the full width of the heading area,
 * optional buttons, optional banner or highlight box, and the glass band at the foot.
 */
export function PageHero({
  crumbs,
  title,
  sub,
  subClass = "",
  titleClass = "",
  buttons,
  banner,
  highlight,
  image = "/assets/brand/hero-product.webp",
  visual,
}: {
  crumbs?: Crumb[];
  title: string;
  sub?: string;
  subClass?: string;
  titleClass?: string;
  buttons?: { primary: LinkItem; secondary?: LinkItem };
  banner?: { heading?: string; items: BannerItem[] };
  highlight?: { title: string; text: string };
  image?: string;
  /** A live visual (the home page's brick-built Q): copy on the left, visual on the right, as on the live site. */
  visual?: ReactNode;
}) {
  const lines = title.split("\n");
  if (visual) {
    return (
      <section className="page-hero relative overflow-hidden pb-14 lg:pb-20">
        <div className="container-x relative z-10">
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
            <div className="hero-in">
              <h1 className={`h-display text-balance ${titleClass}`}>
                {lines.map((line, i) => (
                  <Fragment key={i}>
                    {i > 0 && " "}
                    {brand(line)}
                  </Fragment>
                ))}
              </h1>
              {sub && <p className={`mt-6 max-w-[40rem] text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl ${subClass}`}>{rich(sub)}</p>}
              {buttons && (
                <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <Link href={buttons.primary.href} className="btn-primary group">
                    {buttons.primary.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {buttons.secondary && (
                    <Link href={buttons.secondary.href} className="btn-secondary group">
                      {buttons.secondary.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              )}
            </div>
            <div className="relative h-[34svh] max-h-80 min-h-56 lg:h-[34rem] lg:max-h-none">{visual}</div>
          </div>
          {banner && <Banner {...banner} />}
        </div>
      </section>
    );
  }
  return (
    <section className="page-hero relative overflow-hidden pb-[max(16vw,128px)]">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[max(14vw,112px)]" aria-hidden="true">
        <Image src={image} alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
      </div>
      <div className="container-x relative z-10 text-center">
        {crumbs && (
          <p className="eyebrow mb-6">
            {crumbs.map((crumb, i) => (
              <Fragment key={crumb.label}>
                {i > 0 && " · "}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:underline">
                    {brand(crumb.label)}
                  </Link>
                ) : (
                  brand(crumb.label)
                )}
              </Fragment>
            ))}
          </p>
        )}
        <h1 className={`h-display mx-auto max-w-6xl text-balance ${titleClass}`}>
          {lines.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br className="hidden md:block" />}
              {i > 0 && " "}
              {brand(line)}
            </Fragment>
          ))}
        </h1>
        {sub && <p className={`mx-auto mt-6 max-w-[64rem] text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl ${subClass}`}>{rich(sub)}</p>}
        {buttons && (
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 whitespace-nowrap sm:flex-row sm:items-center sm:gap-4">
            <Link href={buttons.primary.href} className="btn-primary group">
              {buttons.primary.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {buttons.secondary && (
              <Link href={buttons.secondary.href} className="btn-secondary group">
                {buttons.secondary.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        )}
        {banner && <Banner {...banner} />}
        {highlight && (
          <div className="mx-auto mt-12 max-w-2xl rounded-[1.75rem] border-2 border-q-brand bg-white px-7 py-7 lg:mt-14">
            <p className="font-display text-2xl font-medium tracking-tight text-q-ink">{brand(highlight.title)}</p>
            <p className="mt-2 text-lg leading-relaxed text-q-gray-700">{brand(highlight.text)}</p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Text */

export function TextSection({
  id,
  eyebrow,
  heading,
  paragraphs,
  wide = false,
  figure,
  links,
}: {
  id?: string;
  eyebrow?: string;
  heading?: string;
  paragraphs: string[];
  wide?: boolean;
  figure?: ReactNode;
  links?: LinkItem[];
}) {
  return (
    <Section id={id}>
      {heading && <SectionHead eyebrow={eyebrow} heading={heading} />}
      {figure && <Reveal delay={0.1} className="mt-10 lg:mt-14">{figure}</Reveal>}
      <Reveal delay={0.1} className={`${heading || figure ? "mt-8 lg:mt-10" : ""} space-y-5 text-lg leading-relaxed text-q-gray-700 ${wide ? "" : "max-w-4xl"}`}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{rich(paragraph)}</p>
        ))}
      </Reveal>
      <Links links={links} />
    </Section>
  );
}

/** One large line, full width (a statement under cards, a strapline under a section). */
export function Statement({ text, className = "mt-10 lg:mt-14" }: { text: string; className?: string }) {
  return <Reveal className={className}><p className={`font-display text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-tight tracking-tight text-q-ink`}>{brand(text)}</p></Reveal>;
}

/** Small grey text: sources, caveats and the gain share footnote. */
export function Footnote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-white ${className}`}>
      <div className="container-x pb-6">
        <p className="max-w-5xl text-sm leading-relaxed text-q-gray-600">{typeof children === "string" ? rich(children) : children}</p>
      </div>
    </div>
  );
}

/** "* Less a gain share percentage." Placed just above the closing block on every page that quotes the headline saving. */
export function GainShareNote() {
  return <Footnote className="pt-8">* Less a gain share percentage.</Footnote>;
}

/* ---------------------------------------------------------------- Quote panel */

export function QuotePanel({
  large,
  largeOneLine = false,
  support,
  bullets,
  source,
}: {
  large: string;
  largeOneLine?: boolean;
  support: string;
  bullets?: string[];
  source: LinkItem;
}) {
  return (
    <Section>
      <Reveal className="tile border-l-4 border-q-brand px-6 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14" >
        <p
          className={`font-display font-medium tracking-tight text-q-ink ${
            largeOneLine ? "text-[clamp(1.5rem,2.75vw,2.6rem)] leading-tight xl:whitespace-nowrap" : "text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.1]"
          }`}
        >
          {brand(large)}
        </p>
        <p className="mt-6 max-w-4xl text-lg leading-relaxed text-q-gray-700">{brand(support)}</p>
        {bullets && (
          <ul className="mt-4 space-y-2 text-lg text-q-ink">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-q-brand" aria-hidden="true" />
                {bullet}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-8 text-sm text-q-gray-600">
          Source:{" "}
          <a href={source.href} target="_blank" rel="noopener noreferrer" className="underline decoration-black/20 underline-offset-4 hover:text-q-ink hover:decoration-q-brand">
            {source.label}
          </a>
        </p>
      </Reveal>
    </Section>
  );
}

/* ---------------------------------------------------------------- Letter list (CLEAR) */

export type LetterRow = { letter: string; word: string; heading: string; text: string; pill?: string; links?: LinkItem[] };

export function LetterList({
  id,
  eyebrow,
  heading,
  sub,
  rows,
  links,
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  sub?: string;
  rows: LetterRow[];
  links?: LinkItem[];
}) {
  return (
    <Section id={id}>
      <SectionHead eyebrow={eyebrow} heading={heading} intro={sub} wideIntro />
      <ol className="mt-10 border-t border-black/10 lg:mt-14">
        {rows.map((row) => (
          <li key={row.letter} className="border-b border-black/10">
            <Reveal className="grid gap-x-10 gap-y-5 py-9 lg:grid-cols-[7.5rem_0.9fr_1.1fr] lg:py-12">
              <p className={`${numeral} text-[5rem] lg:text-[7rem]`} aria-hidden="true">
                {row.letter}
              </p>
              <div>
                <p className="eyebrow mb-3">{row.word}</p>
                <h3 className="h-sub max-w-md">{brand(row.heading)}</h3>
                {row.pill && (
                  <p className="mt-5 inline-flex flex-wrap items-center gap-x-2 rounded-full bg-q-panel px-3.5 py-1.5 text-sm">
                    <span className="text-q-gray-500">Gartner challenge</span>
                    <span className="font-semibold text-q-ink">{row.pill}</span>
                  </p>
                )}
              </div>
              <div className="lg:pt-1">
                <p className="text-lg leading-relaxed text-q-gray-700">{rich(row.text)}</p>
                <Links links={row.links} />
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <Links links={links} className="mt-8" />
    </Section>
  );
}

/* ---------------------------------------------------------------- Cards */

export type CardItem = {
  tag?: string;
  value?: string;
  title?: string;
  text?: string;
  bullets?: string[];
  href?: string;
};

export function Card({ item, index }: { item: CardItem; index: number }) {
  const body = (
    <>
      {item.tag && <p className="eyebrow">{rich(item.tag)}</p>}
      {item.value &&
        (() => {
          // A card led by a figure and no title uses the figure as its heading, as in David's preview.
          const Value = item.title ? "p" : "h3";
          return <Value className={`${numeral} ${item.tag ? "mt-6" : ""} text-[clamp(3rem,4.4vw,4.25rem)]`}>{brand(item.value)}</Value>;
        })()}
      {item.title && (
        <h3 className={`${item.tag || item.value ? "mt-5" : ""} font-display text-[1.375rem] font-medium leading-snug tracking-tight text-q-ink lg:text-2xl`}>{brand(item.title)}</h3>
      )}
      {item.text && <p className={`${item.title || item.value ? "mt-3" : "mt-5"} leading-relaxed text-q-gray-700`}>{rich(item.text)}</p>}
      {item.bullets && (
        <ul className="mt-4 space-y-2.5">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 leading-relaxed text-q-gray-700">
              <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-q-brand" aria-hidden="true" />
              <span>{rich(bullet)}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
  return (
    <Reveal delay={(index % 4) * 0.06} className="h-full">
      {item.href ? (
        <Link href={item.href} className="tile group flex h-full flex-col px-6 py-7 transition-colors hover:bg-q-panel-hover sm:px-8 sm:py-9">
          {body}
          <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-q-brand-deep">
            Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      ) : (
        <div className="tile flex h-full flex-col px-6 py-7 sm:px-8 sm:py-9">{body}</div>
      )}
    </Reveal>
  );
}

const COLS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 xl:grid-cols-4",
};

export function CardGrid({
  id,
  eyebrow,
  heading,
  headingClass,
  intro,
  wideIntro = true,
  cols = 3,
  items,
  after,
}: {
  id?: string;
  eyebrow?: string;
  heading?: string;
  headingClass?: string;
  intro?: string;
  wideIntro?: boolean;
  cols?: 2 | 3 | 4;
  items: CardItem[];
  after?: ReactNode;
}) {
  return (
    <Section id={id}>
      {heading && <SectionHead eyebrow={eyebrow} heading={heading} intro={intro} wideIntro={wideIntro} headingClass={headingClass} />}
      <ul className={`${heading ? "mt-10 lg:mt-14" : ""} grid gap-4 lg:gap-5 ${COLS[cols]}`}>
        {items.map((item, index) => (
          <li key={(item.title ?? "") + (item.value ?? "") + index}>
            <Card item={item} index={index} />
          </li>
        ))}
      </ul>
      {after}
    </Section>
  );
}

/* ---------------------------------------------------------------- Numbered steps */

export function Steps({
  id,
  eyebrow,
  heading,
  intro,
  steps,
  footnote,
}: {
  id?: string;
  eyebrow?: string;
  heading: string;
  intro?: string;
  steps: { title: string; text: string; icon?: ReactNode }[];
  footnote?: string;
}) {
  const grid = steps.length === 5 ? "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" : "md:grid-cols-2 xl:grid-cols-4";
  return (
    <Section id={id}>
      <div className="tile px-5 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-14">
        <SectionHead eyebrow={eyebrow} heading={heading} intro={intro} wideIntro />
        <ol className={`mt-8 grid gap-4 lg:mt-12 lg:gap-5 ${grid}`}>
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.08} className={`${card} h-full border-t-[3px] border-q-brand px-6 py-7 lg:px-7 lg:py-8`}>
                <p className={`${numeral} text-[3rem] lg:text-[3.5rem]`} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-6 font-display text-xl font-medium leading-snug tracking-tight text-q-ink lg:text-[1.375rem]">
                  {brand(step.title)}
                </h3>
                <p className="mt-2 leading-relaxed text-q-gray-700">{rich(step.text)}</p>
                {step.icon && <div className="mt-6">{step.icon}</div>}
              </Reveal>
            </li>
          ))}
        </ol>
        {footnote && <p className="mt-7 max-w-4xl text-sm leading-relaxed text-q-gray-600">{rich(footnote)}</p>}
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Split section */

export function Split({
  id,
  eyebrow,
  heading,
  lede,
  body,
  links,
  after,
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  lede?: string;
  body?: string;
  links?: LinkItem[];
  after?: ReactNode;
}) {
  return (
    <Section id={id}>
      <Reveal className="grid gap-x-12 gap-y-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow mb-3">{brand(eyebrow)}</p>
          <h2 className="h-sub">{brand(heading)}</h2>
          {lede && <p className="mt-5 text-lg font-medium leading-relaxed text-q-ink">{rich(lede)}</p>}
        </div>
        <div className="lg:pt-8">
          {body && <p className="text-lg leading-relaxed text-q-gray-700">{rich(body)}</p>}
          <Links links={links} />
        </div>
      </Reveal>
      {after}
    </Section>
  );
}

/* ---------------------------------------------------------------- Comparison list */

export function Compare({
  id,
  eyebrow,
  heading,
  before = "Today",
  after = "With QBricks",
  rows,
  links,
}: {
  id?: string;
  eyebrow?: string;
  heading: string;
  before?: string;
  after?: string;
  rows: [string, string][];
  links?: LinkItem[];
}) {
  return (
    <Section id={id}>
      <div className="tile px-5 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-14">
        <SectionHead eyebrow={eyebrow} heading={heading} noStop />
        <div className="mt-8 hidden grid-cols-[1fr_2.5rem_1.15fr] gap-5 border-b border-black/10 pb-4 text-sm text-q-gray-600 md:grid lg:mt-12" aria-hidden="true">
          <p>{brand(before)}</p>
          <span />
          <p className="pl-6">{brand(after)}</p>
        </div>
        <ul className="mt-6 space-y-6 md:mt-5 md:space-y-3">
          {rows.map(([from, to]) => (
            <li key={from}>
              <Reveal className="grid items-center gap-2 md:grid-cols-[1fr_2.5rem_1.15fr] md:gap-5">
                <p className="text-lg leading-snug text-q-gray-600">
                  <span className="mb-1 block text-sm text-q-gray-500 md:sr-only">{brand(before)}</span>
                  {brand(from)}
                </p>
                <span className="text-q-brand-ember" aria-hidden="true">
                  <ArrowRight className="h-4 w-4 rotate-90 md:mx-auto md:h-5 md:w-5 md:rotate-0" />
                </span>
                <p className={`${card} px-5 py-4 text-lg font-semibold leading-snug text-q-ink lg:px-6 lg:py-5`}>
                  <span className="mb-1 block text-sm font-normal text-q-gray-500 md:sr-only">{brand(after)}</span>
                  {brand(to)}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
        <Links links={links} className="mt-8" />
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Table */

export function Table({
  id,
  eyebrow,
  heading,
  head,
  rows,
}: {
  id?: string;
  eyebrow?: string;
  heading: string;
  head: string[];
  rows: string[][];
}) {
  const last = head.length - 1;
  return (
    <Section id={id}>
      <SectionHead eyebrow={eyebrow} heading={heading} />
      <Reveal delay={0.1} className="-mx-4 mt-10 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:mt-14">
        <table className="w-full min-w-[48rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-black/15 text-sm text-q-gray-600">
              {head.map((cell, i) => (
                <th key={cell} scope="col" className={`pb-4 pr-6 font-normal ${i === last ? "text-q-brand-deep" : ""}`}>
                  {brand(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-black/10 align-top">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="py-7 pr-6 font-display text-xl font-medium tracking-tight text-q-ink lg:text-2xl">
                      {brand(cell)}
                    </th>
                  ) : (
                    <td
                      key={i}
                      className={`py-7 pr-6 leading-snug ${i === last ? "rounded-none bg-q-panel px-5 font-semibold text-q-ink" : "text-q-gray-700"}`}
                    >
                      {rich(cell)}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Section>
  );
}

/* ---------------------------------------------------------------- Code example */

export function CodePanel({ eyebrow, heading, intro, code }: { eyebrow?: string; heading: string; intro?: string; code: string }) {
  return (
    <Section>
      <SectionHead eyebrow={eyebrow} heading={heading} intro={intro} wideIntro />
      <Reveal delay={0.1}>
      <pre
        className="mt-10 overflow-x-auto rounded-[1.25rem] bg-q-ink px-6 py-7 font-mono text-[0.9rem] leading-relaxed text-white sm:px-8 lg:mt-12"
        tabIndex={0}
      >
        <code>{code}</code>
      </pre>
      </Reveal>
    </Section>
  );
}
