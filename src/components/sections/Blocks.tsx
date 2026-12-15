import { Fragment, type CSSProperties, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { rich, stop } from "@/components/ui/rich";

/* Site v2 (December 2026) building blocks. Editorial system: white ground, a 12-column grid with a
   recurring 5 / 7 split, hairlines instead of boxes, soft grey tiles only where they earn it, full-bleed
   panel bands for cadence, and red used precisely (the stop, index marks, figures, arrows).
   Copy is passed in exactly as written; see rich() for the marks it understands ([label](/path), **bold**).
   New props are optional, so every existing call keeps working. */

export type LinkItem = { label: string; href: string };
export type Crumb = { label: string; href?: string };

export const textLink = "group inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";
const arrowNudge = "transition-transform duration-200 group-hover:translate-x-1";

export type Tone = "white" | "panel";

/** A page section. `tone="panel"` is a full-bleed grey band; `space` and `divider` set its rhythm. */
export function Section({
  id,
  children,
  className = "",
  tone = "white",
  space = "default",
  divider,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: Tone;
  /** default: the standard white section; loose: a tone band or statement; row: one row in a run of splits. */
  space?: "default" | "loose" | "row";
  /** bleed: a faint full-width line on top (default on white); container: a hairline inside the container; none. */
  divider?: "bleed" | "container" | "none";
}) {
  const panel = tone === "panel";
  const line = divider ?? (panel ? "none" : "bleed");
  if (line === "container") {
    // The hairline sits inside the container; the section keeps only its bottom padding.
    const bottom = space === "row" ? "pb-10 md:pb-12 lg:pb-14" : space === "loose" || panel ? "pb-20 md:pb-28 lg:pb-32" : "pb-12 sm:pb-16 lg:pb-24";
    const top = space === "row" ? "pt-10 md:pt-12 lg:pt-14" : space === "loose" || panel ? "pt-20 md:pt-28 lg:pt-32" : "pt-12 sm:pt-16 lg:pt-24";
    return (
      <section id={id} className={`${bottom} scroll-mt-24 ${panel ? "band-panel" : "bg-white"} ${className}`}>
        <div className="container-x">
          <div className={`section-rule border-t border-black/10 ${top}`}>{children}</div>
        </div>
      </section>
    );
  }
  const pad = space === "row" ? "section-y-xs" : space === "loose" || panel ? "section-y" : "section-y-sm";
  return (
    <section id={id} className={`${pad} scroll-mt-24 ${panel ? "band-panel" : "bg-white"} ${line === "bleed" ? "border-t border-black/5" : ""} ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function Links({ links, className = "mt-6" }: { links?: LinkItem[]; className?: string }) {
  if (!links?.length) return null;
  return (
    <p className={`${className} flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3`}>
      {links.map((link) => (
        <Link key={link.href + link.label} href={link.href} className={textLink}>
          <span>{brand(link.label)}</span> <ArrowRight className={`h-4 w-4 ${arrowNudge}`} />
        </Link>
      ))}
    </p>
  );
}

/**
 * Eyebrow, a section heading with the red full stop, and an optional intro.
 * `layout="split"` puts the heading on the left (7 columns) and the intro on the right (5), bottom-aligned.
 */
export function SectionHead({
  eyebrow,
  heading,
  intro,
  wideIntro = false,
  headingClass = "",
  noStop = false,
  layout = "stack",
}: {
  eyebrow?: string;
  heading: string;
  intro?: ReactNode;
  wideIntro?: boolean;
  headingClass?: string;
  /** Comparison-list headings carry no red full stop (as in David's v2 preview). */
  noStop?: boolean;
  layout?: "stack" | "split";
}) {
  const h = <h2 className={`h-section ${headingClass}`}>{noStop ? rich(heading) : stop(heading)}</h2>;
  const introBody = intro ? (typeof intro === "string" ? rich(intro) : intro) : null;
  if (layout === "split") {
    return (
      <Reveal className="grid-12 lg:items-end">
        <div className="lg:col-span-7">
          {eyebrow && <p className="eyebrow mb-4">{rich(eyebrow)}</p>}
          {h}
        </div>
        {introBody && <div className="lede lg:col-span-5 lg:pb-1.5">{introBody}</div>}
      </Reveal>
    );
  }
  return (
    <Reveal>
      {eyebrow && <p className="eyebrow mb-4">{rich(eyebrow)}</p>}
      {h}
      {introBody && <div className={`lede mt-5 lg:mt-6 ${wideIntro ? "max-w-4xl" : "max-w-3xl"}`}>{introBody}</div>}
    </Reveal>
  );
}

/* ---------------------------------------------------------------- Hero */

export type BannerItem = { title: string; text: string; href?: string };

/**
 * The hero strip: an editorial row under the hero copy. With a heading: the heading on the left with
 * the red index mark, the items in three ruled columns on the right. Without: three ruled columns.
 */
function Banner({ heading, items, className = "" }: { heading?: string; items: BannerItem[]; className?: string }) {
  const itemClass = `border-t border-black/10 pt-6 first:border-t-0 first:pt-0 md:border-l md:border-t-0 md:px-6 md:pt-0 md:first:border-l-0 md:first:pl-0 lg:px-8 ${
    heading ? "xl:first:border-l xl:first:pl-8" : ""
  }`;
  const list = (
    <ul className={`grid gap-6 md:grid-cols-3 md:gap-0 ${heading ? "xl:col-span-9" : ""}`}>
      {items.map((item) => {
        const inner = (
          <>
            <span className="h-card flex items-start justify-between gap-3 transition-colors group-hover:text-q-brand-deep">
              <span>{brand(item.title)}</span>
              {item.href && <ArrowRight className={`mt-[0.3em] h-4 w-4 shrink-0 text-q-brand-deep ${arrowNudge}`} aria-hidden="true" />}
            </span>
            <span className="mt-2.5 block text-[0.95rem] leading-relaxed text-q-gray-700">{brand(item.text)}</span>
          </>
        );
        return (
          <li key={item.title} className={itemClass}>
            {item.href ? (
              <Link href={item.href} className="group block h-full">
                {inner}
              </Link>
            ) : (
              <div className="h-full">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className={`rule-top mt-16 pt-8 text-left lg:mt-20 lg:pt-10 ${className}`}>
      {heading ? (
        <div className="grid gap-y-8 xl:grid-cols-12 xl:gap-x-10">
          <p className="max-w-md font-display text-xl font-medium leading-snug tracking-tight text-q-ink lg:text-2xl xl:col-span-3 xl:pr-2">{brand(heading)}</p>
          {list}
        </div>
      ) : (
        list
      )}
    </div>
  );
}

const HERO_BAND = "clamp(170px, 20vw, 320px)";

/**
 * Page hero: breadcrumb eyebrow, H1, a sub paragraph at reading width, optional buttons,
 * optional banner strip or highlight, and the glass band at the foot.
 * With `visual` (home page): copy on the left, the live visual on the right.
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
  imagePosition = "50% 80%",
  align = "center",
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
  /** CSS object-position for the glass band, so its subject sits fully in frame. */
  imagePosition?: string;
  /** Reserved for later use; pages stay centred in this pass. */
  align?: "center" | "left";
  /** A live visual (the home page's brick-built Q): copy on the left, visual on the right, as on the live site. */
  visual?: ReactNode;
}) {
  const lines = title.split("\n");
  const buttonRow = (centred: boolean) =>
    buttons && (
      <div className={`mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4 ${centred ? "justify-center whitespace-nowrap" : ""}`}>
        <Link href={buttons.primary.href} className="btn-primary group">
          {buttons.primary.label} <ArrowRight className={`h-4 w-4 ${arrowNudge}`} />
        </Link>
        {buttons.secondary && (
          <Link href={buttons.secondary.href} className="btn-secondary group">
            {buttons.secondary.label} <ArrowRight className={`h-4 w-4 ${arrowNudge}`} />
          </Link>
        )}
      </div>
    );

  if (visual) {
    return (
      <section className="page-hero relative overflow-hidden pb-16 lg:pb-24">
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
              {sub && <p className={`lede mt-6 max-w-[36rem] sm:mt-8 ${subClass}`}>{rich(sub)}</p>}
              {buttonRow(false)}
            </div>
            <div className="relative h-[34svh] max-h-80 min-h-56 lg:h-[34rem] lg:max-h-none">{visual}</div>
          </div>
          {banner && <Banner {...banner} />}
        </div>
      </section>
    );
  }

  const left = align === "left";
  // Long titles (a sentence and more) step down a size and take a wider measure, so they sit in two or three lines.
  const long = title.length > 80;
  return (
    <section className="page-hero relative overflow-hidden" style={{ paddingBottom: `calc(${HERO_BAND} + 2rem)` }}>
      <div className="pointer-events-none absolute inset-x-0 bottom-0" style={{ height: HERO_BAND }} aria-hidden="true">
        <Image src={image} alt="" fill priority className="object-cover" style={{ objectPosition: imagePosition } as CSSProperties} sizes="100vw" />
      </div>
      <div className={`container-x relative z-10 ${left ? "text-left" : "text-center"}`}>
        {crumbs && (
          <p className="eyebrow mb-5">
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
        <h1 className={`h-display ${long ? "h-display-long max-w-6xl" : "max-w-5xl"} text-balance ${left ? "" : "mx-auto"} ${titleClass}`}>
          {lines.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br className="hidden md:block" />}
              {i > 0 && " "}
              {brand(line)}
            </Fragment>
          ))}
        </h1>
        {sub && <p className={`lede mt-6 max-w-3xl sm:mt-7 ${left ? "" : "mx-auto"} ${subClass}`}>{rich(sub)}</p>}
        {buttonRow(!left)}
        {banner && <Banner {...banner} className={`${banner.heading ? "max-w-6xl" : "max-w-5xl"} ${left ? "" : "mx-auto"}`} />}
        {highlight && (
          <div className={`tile mt-12 max-w-2xl rounded-2xl px-7 py-6 text-left lg:mt-14 lg:rounded-2xl lg:px-8 lg:py-7 ${left ? "" : "mx-auto"}`}>
            <span className="mark mb-4" aria-hidden="true" />
            <p className="h-card lg:text-2xl">{brand(highlight.title)}</p>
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
  layout = "stack",
  tone,
}: {
  id?: string;
  eyebrow?: string;
  heading?: string;
  paragraphs: string[];
  wide?: boolean;
  figure?: ReactNode;
  links?: LinkItem[];
  /** stack: heading over text; split: heading left (5 columns), text right; lead: one large intro paragraph. */
  layout?: "stack" | "split" | "lead";
  tone?: Tone;
}) {
  if (layout === "split") {
    return (
      <Section id={id} tone={tone}>
        <div className="grid-12">
          <div className="lg:col-span-5">{heading && <SectionHead eyebrow={eyebrow} heading={heading} />}</div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-3">
            {figure && <Reveal delay={0.1} className="mb-8">{figure}</Reveal>}
            <Reveal delay={0.1} className="max-w-[42rem] space-y-5 text-lg leading-relaxed text-q-gray-700">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{rich(paragraph)}</p>
              ))}
            </Reveal>
            <Links links={links} className="mt-8" />
          </div>
        </div>
      </Section>
    );
  }
  const lead = layout === "lead";
  return (
    <Section id={id} tone={tone}>
      {heading && <SectionHead eyebrow={eyebrow} heading={heading} />}
      {figure && <Reveal delay={0.1} className="mt-10 lg:mt-14">{figure}</Reveal>}
      <Reveal
        delay={0.1}
        className={`${heading || figure ? "mt-8 lg:mt-10" : ""} ${
          lead ? "lead-type max-w-5xl space-y-6" : `space-y-5 text-lg leading-relaxed text-q-gray-700 ${wide ? "max-w-5xl" : "max-w-3xl"}`
        }`}
      >
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{rich(paragraph)}</p>
        ))}
      </Reveal>
      <Links links={links} className="mt-8" />
    </Section>
  );
}

/** Heading and text on one side (5 columns), a brand picture on the other (7). */
export function MediaSplit({
  id,
  eyebrow,
  heading,
  paragraphs,
  image,
  reverse = false,
  tone,
  imagePosition = "50% 50%",
}: {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs: string[];
  image: string;
  reverse?: boolean;
  tone?: Tone;
  imagePosition?: string;
}) {
  return (
    <Section id={id} tone={tone}>
      <div className="grid-12 items-center gap-y-10">
        <div className={`lg:col-span-5 ${reverse ? "lg:order-2 lg:col-start-8" : ""}`}>
          <SectionHead eyebrow={eyebrow} heading={heading} />
          <Reveal delay={0.1} className="mt-6 max-w-[42rem] space-y-5 text-lg leading-relaxed text-q-gray-700 lg:mt-8">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{rich(paragraph)}</p>
            ))}
          </Reveal>
        </div>
        <Reveal delay={0.15} className={`tile relative aspect-[4/3] lg:col-span-7 ${reverse ? "lg:order-1 lg:col-start-1 lg:row-start-1" : "lg:col-start-6"}`}>
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="tile-img object-cover" style={{ objectPosition: imagePosition }} aria-hidden="true" />
        </Reveal>
      </div>
    </Section>
  );
}

/** One large line, anchored on a hairline with the red index mark (a statement under cards or a section). */
export function Statement({ text, className = "mt-14 lg:mt-20" }: { text: string; className?: string }) {
  return (
    <Reveal className={className}>
      <div className="rule-top pt-8">
        <p className="max-w-5xl font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.15] tracking-[-0.02em] text-q-ink">{brand(text)}</p>
      </div>
    </Reveal>
  );
}

/** Small grey text: sources, caveats and the gain share footnote. */
export function Footnote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`footnote bg-white ${className}`}>
      <div className="container-x pb-8">
        <span className="mb-4 block w-10 border-t border-black/15" aria-hidden="true" />
        <p className="max-w-4xl text-sm leading-relaxed text-q-gray-600">{typeof children === "string" ? rich(children) : children}</p>
      </div>
    </div>
  );
}

/** "* Less a gain share percentage." Placed just above the closing block on every page that quotes the headline saving. */
export function GainShareNote() {
  return <Footnote className="pt-2">* Less a gain share percentage.</Footnote>;
}

/* ---------------------------------------------------------------- Quote panel */

export function QuotePanel({
  large,
  largeOneLine = false,
  split = false,
  support,
  bullets,
  source,
  tone = "panel",
}: {
  large: string;
  largeOneLine?: boolean;
  /** Statement on the left, the reasons and source on the right (home page). */
  split?: boolean;
  support: string;
  bullets?: string[];
  source: LinkItem;
  /** panel: the soft grey tile; ink: the page's one dark moment. */
  tone?: "panel" | "ink";
}) {
  const ink = tone === "ink";
  const surface = ink ? "on-ink relative overflow-hidden rounded-[1.5rem] bg-q-ink lg:rounded-[1.75rem]" : "tile";
  const largeClass = split
    ? "text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.05] text-balance"
    : largeOneLine
      ? "text-[clamp(1.5rem,2.75vw,2.6rem)] leading-tight"
      : "text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.1]";
  return (
    <Section>
      <Reveal className={`${surface} px-7 py-12 sm:px-12 lg:px-16 ${split ? "lg:py-20" : "lg:py-16"}`}>
        <div className={split ? "grid-12 gap-y-10 lg:items-center" : ""}>
          <div className={split ? "lg:col-span-7" : ""}>
            <span className={`mark mb-7 ${ink ? "!bg-q-brand-ember" : ""}`} aria-hidden="true" />
            <p className={`font-display font-medium tracking-[-0.025em] ${ink ? "text-white" : "text-q-ink"} ${largeClass}`}>{brand(large)}</p>
          </div>
          <div className={split ? "lg:col-span-4 lg:col-start-9" : ""}>
            <p className={`${split ? "" : "mt-6"} max-w-3xl text-lg leading-relaxed ${ink ? "text-white/75" : "text-q-gray-700"}`}>{brand(support)}</p>
            {bullets && (
              <ul className={split ? `mt-4 border-b ${ink ? "border-white/15" : "border-black/10"}` : "mt-4 space-y-2"}>
                {bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className={`flex items-center gap-3.5 ${
                      split ? `border-t py-3.5 font-display text-lg tracking-tight ${ink ? "border-white/15 text-white" : "border-black/10 text-q-ink"}` : `text-lg ${ink ? "text-white" : "text-q-ink"}`
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 shrink-0 ${split ? "" : "rounded-full"} ${ink ? "bg-q-brand-ember" : "bg-q-brand"}`} aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
            <p className={`mt-8 text-sm ${ink ? "text-white/70" : "text-q-gray-600"}`}>
              Source:{" "}
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`underline underline-offset-4 ${ink ? "decoration-white/30 hover:text-white hover:decoration-q-brand-ember" : "decoration-black/20 hover:text-q-ink hover:decoration-q-brand"}`}
              >
                {source.label}
              </a>
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------------------------------------------------------------- Letter list (CLEAR) */

export type LetterRow = { letter: string; word: string; heading: string; text: string; pill?: string; links?: LinkItem[] };

const letterNumeral = "font-display font-light leading-none tracking-[-0.04em] text-q-brand-ember";

/** Five letters across: 2 + 2 + 1 (the last spans) on two columns, 3 + 2 on a six-column track at lg, 5-up at xl. */
function acrossSpan(index: number): string {
  if (index < 3) return "lg:col-span-2 xl:col-span-1";
  if (index === 3) return "lg:col-span-3 xl:col-span-1";
  return "sm:col-span-2 lg:col-span-3 xl:col-span-1";
}

export function LetterList({
  id,
  eyebrow,
  heading,
  sub,
  rows,
  links,
  across = false,
  tone,
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  sub?: string;
  rows: LetterRow[];
  links?: LinkItem[];
  /** One column per letter, side by side, so the letters spell the word across the page (home page). */
  across?: boolean;
  tone?: Tone;
}) {
  if (across) {
    return (
      <Section id={id} tone={tone}>
        <SectionHead eyebrow={eyebrow} heading={heading} intro={sub} wideIntro />
        <ol className={`mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-16 ${rows.length === 5 ? "lg:grid-cols-6" : "lg:grid-cols-3"} xl:grid-cols-5`}>
          {rows.map((row, index) => (
            <li key={row.letter} className={rows.length === 5 ? acrossSpan(index) : ""}>
              <Reveal delay={index * 0.08} className="rule-top flex h-full flex-col pt-7">
                <p className={`${letterNumeral} text-[clamp(4.5rem,6vw,6.5rem)]`} aria-hidden="true">
                  {row.letter}
                </p>
                <p className="eyebrow mt-6">{row.word}</p>
                <h3 className="h-card mt-2 sm:min-h-[2.5em] xl:min-h-[3.75em]">{brand(row.heading)}</h3>
                {row.pill && (
                  <p className="mt-4 flex flex-col gap-0.5 border-t border-black/10 pt-3 text-sm">
                    <span className="text-q-gray-600">Gartner challenge</span>
                    <span className="font-semibold text-q-ink">{row.pill}</span>
                  </p>
                )}
                <p className="mt-4 leading-relaxed text-q-gray-700">{rich(row.text)}</p>
                <Links links={row.links} className="mt-auto pt-5 sm:!flex-col !gap-2" />
              </Reveal>
            </li>
          ))}
        </ol>
        <Links links={links} className="mt-12" />
      </Section>
    );
  }
  return (
    <Section id={id} tone={tone}>
      <SectionHead eyebrow={eyebrow} heading={heading} intro={sub} wideIntro />
      <ol className="mt-10 border-t border-black/10 lg:mt-14">
        {rows.map((row) => (
          <li key={row.letter} className="border-b border-black/10">
            <Reveal className="grid-12 gap-y-5 py-9 lg:py-12">
              <p className={`${letterNumeral} text-[5rem] lg:col-span-2 lg:text-[7rem]`} aria-hidden="true">
                {row.letter}
              </p>
              <div className="lg:col-span-4 lg:pt-2">
                <p className="eyebrow mb-3">{row.word}</p>
                <h3 className="h-sub max-w-md">{brand(row.heading)}</h3>
                {row.pill && (
                  <p className="mt-5 inline-flex flex-wrap items-center gap-x-2 rounded-full bg-q-panel px-3.5 py-1.5 text-sm">
                    <span className="text-q-gray-600">Gartner challenge</span>
                    <span className="font-semibold text-q-ink">{row.pill}</span>
                  </p>
                )}
              </div>
              <div className="lg:col-span-6 lg:pt-10">
                <p className="max-w-[42rem] text-lg leading-relaxed text-q-gray-700">{rich(row.text)}</p>
                <Links links={row.links} />
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <Links links={links} className="mt-10" />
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
  /** A brand picture at the top of the card, or beside the text with imageSide. */
  image?: string;
  imageSide?: boolean;
};

export type CardVariant = "tiles" | "ruled" | "bento";

const readMore = (
  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-q-brand-deep">
    Read more <ArrowRight className={`h-4 w-4 ${arrowNudge}`} />
  </span>
);

export function Card({
  item,
  index,
  variant = "tiles",
  featured = false,
  featureImage,
  tagTone = "eyebrow",
}: {
  item: CardItem;
  index: number;
  variant?: CardVariant;
  /** eyebrow: the red eyebrow; muted: small grey text, as resource tags read on the resources hub. */
  tagTone?: "eyebrow" | "muted";
  /** The lead item of a bento grid: larger title and text, optional picture. */
  featured?: boolean;
  featureImage?: string;
}) {
  const ruled = variant === "ruled";
  const big = variant === "bento" && featured;
  const pad = ruled ? "" : big ? "p-7 sm:p-9 lg:p-10" : variant === "bento" ? "p-6 lg:p-7" : "p-7 lg:p-8";
  const topImage = !ruled && (item.image && !item.imageSide ? item.image : big ? featureImage : undefined);
  const imageBleed = big ? "-mx-7 -mt-7 mb-8 sm:-mx-9 sm:-mt-9 lg:-mx-10 lg:-mt-10" : variant === "bento" ? "-mx-6 -mt-6 mb-6 lg:-mx-7 lg:-mt-7" : "-mx-7 -mt-7 mb-7 lg:-mx-8 lg:-mt-8";

  const body = (
    <>
      {topImage && (
        <div className={`relative overflow-hidden ${imageBleed} ${big ? "aspect-[16/9] lg:aspect-[2/1]" : "aspect-[16/9]"}`} aria-hidden="true">
          <Image src={topImage} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="tile-img object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
      )}
      {item.tag && <p className={tagTone === "muted" ? "text-sm leading-snug text-q-gray-600" : "eyebrow"}>{rich(item.tag)}</p>}
      {item.value &&
        (() => {
          // A card led by a figure and no title uses the figure as its heading, as in David's preview.
          const Value = item.title ? "p" : "h3";
          return <Value className={`stat ${item.tag ? (ruled ? "mt-5" : "mt-6") : ""}`}>{brand(item.value)}</Value>;
        })()}
      {item.title && (
        <h3 className={`${item.tag || item.value ? "mt-4" : ""} ${big ? "h-sub" : "h-card"} transition-colors ${item.href ? "group-hover:text-q-brand-deep" : ""}`}>
          {brand(item.title)}
        </h3>
      )}
      {item.text && <p className={`${item.title || item.value ? "mt-3" : "mt-4"} ${big ? "text-lg" : ""} leading-relaxed text-q-gray-700`}>{rich(item.text)}</p>}
      {item.bullets && (
        <ul className="mt-5 space-y-2.5">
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

  if (item.image && item.imageSide && !ruled) {
    const side = (
      <>
        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[16rem]" aria-hidden="true">
          <Image src={item.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="tile-img object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
        <div className="flex flex-col p-7 lg:p-9">
          {body}
          {item.href && readMore}
        </div>
      </>
    );
    return (
      <Reveal delay={(index % 4) * 0.06} className="h-full">
        {item.href ? (
          <Link href={item.href} className="tile group grid h-full overflow-hidden transition-colors hover:bg-q-panel-hover md:grid-cols-2">
            {side}
          </Link>
        ) : (
          <div className="tile grid h-full overflow-hidden md:grid-cols-2">{side}</div>
        )}
      </Reveal>
    );
  }

  const surface = ruled ? "rule-top pt-7" : `tile ${pad}`;
  return (
    <Reveal delay={(index % 4) * 0.06} className="h-full">
      {item.href ? (
        <Link href={item.href} className={`${surface} group flex h-full flex-col ${ruled ? "" : "transition-colors hover:bg-q-panel-hover"}`}>
          {body}
          {readMore}
        </Link>
      ) : (
        <div className={`${surface} flex h-full flex-col`}>{body}</div>
      )}
    </Reveal>
  );
}

const COLS: Record<CardVariant, Record<number, string>> = {
  tiles: { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" },
  ruled: { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" },
  bento: { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 xl:grid-cols-4" },
};

/**
 * Bento: item 0 is featured (two columns wide, two rows tall at the widest layout). Every row closes:
 * when the items do not fill the last row, the last item spans the rest of it.
 */
function bentoClass(index: number, n: number, cols: 2 | 3 | 4): string {
  if (cols === 2) {
    if (index === 0) return "md:col-span-2";
    return index === n - 1 && (n - 1) % 2 === 1 ? "md:col-span-2" : "";
  }
  const wide = cols === 3 ? "lg" : "xl";
  if (index === 0) return wide === "lg" ? "md:col-span-2 lg:row-span-2" : "md:col-span-2 xl:row-span-2";
  if (index !== n - 1) return "";
  const classes: string[] = [];
  // Two-column layout (md): the featured item fills a row; the rest pair up.
  if ((n - 1) % 2 === 1) classes.push(wide === "lg" ? "md:col-span-2 lg:col-span-1" : "md:col-span-2 xl:col-span-1");
  // Widest layout: featured takes four cells.
  const rem = (n + 3) % cols;
  if (rem !== 0) {
    const span = cols - rem + 1;
    const map: Record<string, string> = { "lg-2": "lg:col-span-2", "lg-3": "lg:col-span-3", "xl-2": "xl:col-span-2", "xl-3": "xl:col-span-3", "xl-4": "xl:col-span-4" };
    classes.push(map[`${wide}-${span}`] ?? "");
  }
  return classes.join(" ");
}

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
  variant = "tiles",
  layout = "stack",
  tone,
  featureImage,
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
  /** tiles: soft grey cards; ruled: no surface, a hairline with the red index mark; bento: one featured tile plus supporting tiles. */
  variant?: CardVariant;
  layout?: "stack" | "split";
  tone?: Tone;
  /** Bento only: a brand picture at the top of the featured tile. */
  featureImage?: string;
}) {
  const gap = variant === "ruled" ? "gap-x-8 gap-y-12 lg:gap-x-10" : "gap-4 lg:gap-5";
  return (
    <Section id={id} tone={tone}>
      {heading && <SectionHead eyebrow={eyebrow} heading={heading} intro={intro} wideIntro={wideIntro} headingClass={headingClass} layout={layout} />}
      <ul className={`${heading ? (variant === "ruled" ? "mt-12 lg:mt-16" : "mt-10 lg:mt-14") : ""} grid ${gap} ${COLS[variant][cols]}`}>
        {items.map((item, index) => (
          <li key={(item.title ?? "") + (item.value ?? "") + index} className={variant === "bento" ? bentoClass(index, items.length, cols) : ""}>
            <Card item={item} index={index} variant={variant} featured={variant === "bento" && index === 0} featureImage={featureImage} />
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
  tone = "panel",
}: {
  id?: string;
  eyebrow?: string;
  heading: string;
  intro?: string;
  steps: { title: string; text: string; icon?: ReactNode }[];
  footnote?: string;
  /** panel (default): a full-bleed grey band; white: on the page ground. */
  tone?: Tone;
}) {
  const grid = steps.length === 5 ? "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" : steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-4";
  return (
    <Section id={id} tone={tone}>
      <SectionHead eyebrow={eyebrow} heading={heading} intro={intro} wideIntro />
      <ol className={`mt-12 grid gap-x-8 gap-y-12 lg:mt-16 ${grid}`}>
        {steps.map((step, index) => (
          <li key={step.title}>
            <Reveal delay={index * 0.08} className="h-full">
              <p className="font-display text-[2.75rem] font-light leading-none tracking-[-0.04em] text-q-brand-ember" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div className="relative mt-5 border-t border-black/10" aria-hidden="true">
                <span className="absolute -top-[4.5px] left-0 h-2 w-2 rounded-full bg-q-brand" />
              </div>
              <h3 className="h-card mt-5">{brand(step.title)}</h3>
              <p className="mt-2 leading-relaxed text-q-gray-700">{rich(step.text)}</p>
              {step.icon && <div className="mt-6">{step.icon}</div>}
            </Reveal>
          </li>
        ))}
      </ol>
      {footnote && <p className="mt-10 max-w-4xl text-sm leading-relaxed text-q-gray-600">{rich(footnote)}</p>}
    </Section>
  );
}

/* ---------------------------------------------------------------- Split section */

/**
 * A numbered chapter: eyebrow, heading and lede on the left, body and links on the right.
 * row (default): consecutive Splits read as one ruled list. panel: the same row on a soft tile (one per run).
 * feature: text on the left, a brand picture on the right (one per page).
 */
export function Split({
  id,
  eyebrow,
  heading,
  lede,
  body,
  links,
  after,
  variant = "row",
  image,
  imagePosition = "50% 50%",
  divider = "container",
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  lede?: string;
  body?: string;
  links?: LinkItem[];
  after?: ReactNode;
  variant?: "row" | "panel" | "feature";
  /** container (default): the hairline above the row; none: no hairline (e.g. directly under a band, which is also handled automatically). */
  divider?: "container" | "none";
  /** feature only: the brand picture. */
  image?: string;
  imagePosition?: string;
}) {
  const head = (
    <>
      <p className="eyebrow mb-4">{brand(eyebrow)}</p>
      <h2 className="h-sub">{brand(heading)}</h2>
      {lede && <p className="mt-5 max-w-[36rem] text-lg font-medium leading-relaxed text-q-ink">{rich(lede)}</p>}
    </>
  );
  const bodyBlock = (
    <>
      {body && <p className="max-w-[42rem] text-lg leading-relaxed text-q-gray-700">{rich(body)}</p>}
      <Links links={links} />
    </>
  );

  if (variant === "feature") {
    return (
      <Section id={id} space="row" divider={divider}>
        <Reveal className="grid-12 items-center gap-y-10">
          <div className="lg:col-span-5">
            {head}
            {body || links?.length ? <div className="mt-6">{bodyBlock}</div> : null}
          </div>
          {image && (
            <div className="tile relative aspect-[4/3] lg:col-span-6 lg:col-start-7" aria-hidden="true">
              <Image src={image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="tile-img object-cover" style={{ objectPosition: imagePosition }} />
            </div>
          )}
        </Reveal>
        {after}
      </Section>
    );
  }

  const grid = (
    <Reveal className={`grid-12 gap-y-6 ${variant === "panel" ? "tile px-7 py-10 sm:px-10 lg:px-12 lg:py-14" : ""}`}>
      <div className="lg:col-span-5">{head}</div>
      <div className="lg:col-span-6 lg:col-start-7 lg:pt-9">{bodyBlock}</div>
    </Reveal>
  );
  return (
    <Section id={id} space="row" divider={variant === "panel" ? "none" : divider}>
      {grid}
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
  tone = "white",
}: {
  id?: string;
  eyebrow?: string;
  heading: string;
  before?: string;
  after?: string;
  rows: [string, string][];
  links?: LinkItem[];
  tone?: Tone;
}) {
  const highlight = tone === "panel" ? "bg-white" : "bg-q-panel";
  const cols = "md:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1.1fr)]";
  return (
    <Section id={id} tone={tone}>
      <SectionHead eyebrow={eyebrow} heading={heading} noStop />
      <div className={`mt-12 hidden ${cols} text-sm text-q-gray-600 md:grid lg:mt-16`} aria-hidden="true">
        <p className="self-end pb-4">{brand(before)}</p>
        <span />
        <p className={`rounded-t-2xl ${highlight} px-6 pb-4 pt-5 font-semibold text-q-brand-deep`}>{brand(after)}</p>
      </div>
      <ul className="mt-8 md:mt-0">
        {rows.map(([from, to], index) => (
          <li key={from}>
            <Reveal className={`grid items-stretch gap-y-2 border-t border-black/10 py-5 md:border-t-0 md:py-0 ${cols}`}>
              <p className="text-balance text-lg leading-snug text-q-gray-600 md:border-t md:border-black/10 md:py-5 md:pr-6">
                <span className="mb-1 block text-sm text-q-gray-600 md:sr-only">{brand(before)}</span>
                {brand(from)}
              </p>
              <span className="flex items-start text-q-brand-ember md:mr-5 md:border-t md:border-black/10 md:pt-[1.4rem]" aria-hidden="true">
                <ArrowRight className="h-4 w-4 rotate-90 md:h-5 md:w-5 md:rotate-0" />
              </span>
              <p
                className={`${highlight} text-balance rounded-2xl px-5 py-4 text-lg font-semibold leading-snug text-q-ink md:rounded-none md:border-t md:border-black/[0.06] md:px-6 md:py-5 ${
                  index === rows.length - 1 ? "md:rounded-b-2xl" : ""
                }`}
              >
                <span className="mb-1 block text-sm font-normal text-q-gray-600 md:sr-only">{brand(after)}</span>
                {brand(to)}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
      <Links links={links} className="mt-10" />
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
  tone,
}: {
  id?: string;
  eyebrow?: string;
  heading: string;
  head: string[];
  rows: string[][];
  tone?: Tone;
}) {
  const last = head.length - 1;
  const highlight = tone === "panel" ? "bg-white" : "bg-q-panel";
  return (
    <Section id={id} tone={tone}>
      <SectionHead eyebrow={eyebrow} heading={heading} />
      <Reveal delay={0.1} className="-mx-4 mt-12 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:mt-16">
        <table className="w-full min-w-[48rem] border-separate border-spacing-0 text-left">
          <thead>
            <tr className="text-sm text-q-gray-600">
              {head.map((cell, i) => (
                <th
                  key={cell}
                  scope="col"
                  className={`border-b border-black/15 pb-4 pr-6 align-bottom font-normal ${i === last ? `rounded-t-2xl ${highlight} px-6 pt-5 font-semibold text-q-brand-deep` : ""}`}
                >
                  {brand(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={row[0]} className="align-top">
                {row.map((cell, i) => {
                  const edge = r === rows.length - 1 ? "" : "border-b border-black/10";
                  return i === 0 ? (
                    <th key={i} scope="row" className={`h-card py-6 pr-6 ${edge}`}>
                      {brand(cell)}
                    </th>
                  ) : (
                    <td
                      key={i}
                      className={`py-6 pr-6 leading-snug ${edge} ${i === last ? `${highlight} px-6 font-semibold text-q-ink ${r === rows.length - 1 ? "rounded-b-2xl" : "!border-black/[0.06]"}` : "text-q-gray-700"}`}
                    >
                      {rich(cell)}
                    </td>
                  );
                })}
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
          className="mt-10 overflow-x-auto rounded-[1.5rem] bg-q-ink px-7 py-8 font-mono text-[0.9rem] leading-7 text-white lg:mt-12 lg:px-10 lg:py-10"
          tabIndex={0}
        >
          <code>{code}</code>
        </pre>
      </Reveal>
    </Section>
  );
}
