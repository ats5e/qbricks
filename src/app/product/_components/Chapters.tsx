import Image from "next/image";
import type { ReactNode } from "react";
import { Links, Section, type LinkItem } from "@/components/sections/Blocks";
import { brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { rich } from "@/components/ui/rich";

/* Layout variants for the numbered chapters on the product sub-pages. Each one renders exactly the
   same elements, in the same order, as the shared Split (eyebrow, heading, lede, body, links), so the
   words never change; only the composition does. Plain rows still use Split from Blocks. */

export type Chapter = { eyebrow: string; heading: string; lede?: string; body?: string; links?: LinkItem[] };
type Divider = "container" | "none";

function Head({ eyebrow, heading, lede }: Chapter) {
  return (
    <>
      <p className="eyebrow mb-4">{brand(eyebrow)}</p>
      <h2 className="h-sub">{brand(heading)}</h2>
      {lede && <p className="mt-5 max-w-[36rem] text-lg font-medium leading-relaxed text-q-ink">{rich(lede)}</p>}
    </>
  );
}

function Body({ body, links }: Chapter) {
  return (
    <>
      {body && <p className="max-w-[42rem] text-lg leading-relaxed text-q-gray-700">{rich(body)}</p>}
      <Links links={links} />
    </>
  );
}

const hasBody = (c: Chapter) => Boolean(c.body || c.links?.length);

/** The page's key chapter on a full-bleed grey band, so the run of rows gets one change of tone. */
export function ChapterBand({ after, ...c }: Chapter & { after?: ReactNode }) {
  return (
    <Section tone="panel">
      <Reveal className="grid-12 gap-y-6">
        <div className="lg:col-span-5">
          <Head {...c} />
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-9">
          <Body {...c} />
        </div>
      </Reveal>
      {after}
    </Section>
  );
}

/**
 * Two short chapters side by side, split by a fine vertical rule. A subgrid lines up the eyebrows,
 * headings, ledes and bodies across the pair, so the two read as one row.
 */
export function ChapterPair({ items, divider = "container" }: { items: [Chapter, Chapter]; divider?: Divider }) {
  return (
    <Section space="row" divider={divider}>
      <div className="grid gap-y-10 lg:grid-cols-2 lg:grid-rows-[repeat(4,auto)] lg:gap-y-0">
        {items.map((c, i) => (
          <Reveal
            key={c.eyebrow}
            delay={i * 0.08}
            className={
              i === 0
                ? "lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:pr-12 xl:pr-16"
                : "border-t border-black/10 pt-10 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0 xl:pl-16"
            }
          >
            <p className="eyebrow mb-4">{brand(c.eyebrow)}</p>
            <h2 className="h-sub">{brand(c.heading)}</h2>
            {c.lede ? <p className="mt-5 max-w-[36rem] text-lg font-medium leading-relaxed text-q-ink">{rich(c.lede)}</p> : <div aria-hidden="true" />}
            {hasBody(c) ? (
              <div className="mt-6">
                <Body {...c} />
              </div>
            ) : (
              <div aria-hidden="true" />
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Text on the left (5 columns), the brand picture on the right with the larger share (7 columns). */
export function ChapterFeature({
  image,
  imagePosition = "50% 50%",
  aspect = "aspect-[4/3]",
  divider = "container",
  after,
  ...c
}: Chapter & { image: string; imagePosition?: string; aspect?: string; divider?: Divider; after?: ReactNode }) {
  return (
    <Section space="row" divider={divider}>
      <Reveal className="grid-12 items-center gap-y-10">
        <div className="lg:col-span-5">
          <Head {...c} />
          {hasBody(c) && (
            <div className="mt-6">
              <Body {...c} />
            </div>
          )}
        </div>
        <div className={`tile relative ${aspect} lg:col-span-7 lg:col-start-6`} aria-hidden="true">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="tile-img object-cover" style={{ objectPosition: imagePosition }} />
        </div>
      </Reveal>
      {after}
    </Section>
  );
}
