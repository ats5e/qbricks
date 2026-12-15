import { type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, Cpu, FileCheck2, Unlock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { rich, stop } from "@/components/ui/rich";
import {
  AiReadyScene,
  ContractsScene,
  GovernanceScene,
  IntegrationsScene,
  LineageScene,
  WorkflowScene,
  type SceneProps,
} from "@/components/interactive/scenes";

/*
 * The template behind the six capability overviews
 * (/resources/qbricks-{databricks,fabric,snowflake,quantexa,cloudera,alteryx}).
 * Site v2: the live pages' words, in the redesign's look (white ground, grey tiles,
 * Outfit headings, red numerals). Content strings understand rich() marks, so a page
 * can link the first mention of a feature to its page.
 */

const scenes = {
  lineage: LineageScene,
  governance: GovernanceScene,
  aiready: AiReadyScene,
  contracts: ContractsScene,
  integrations: IntegrationsScene,
  workflow: WorkflowScene,
} as const;

const pillarIcons = [Cpu, FileCheck2, Unlock];

export type CapabilityContent = {
  partner: string;
  partnerLogo?: string;
  scene: keyof typeof scenes;
  sceneBadge: string;
  eyebrow: string;
  heroIntro: string;
  handoffLabel: string;
  handoff: {
    sourceItems: string[];
    qbricksItems: string[];
    productTags: string;
    partnerItems: string[];
    partnerTag: string;
  };
  pillars: { kicker: string; title: string; text: string }[];
  gap: { eyebrow: string; title: string; text: string };
  stepsTitle: string;
  steps: { title: string; text: string }[];
  computeNote: string;
  outcome: string;
  fits: {
    title: string;
    intro: string;
    qbricksHandles: string[];
    partnerHandlesTitle: string;
    partnerHandles: string[];
    complementary: string;
    cards: { kicker: string; title: string; text: string }[];
    closing: string;
  };
};

/** A heading in main's words: the red stop only where the text already ends with one. */
function heading(text: string): ReactNode {
  return text.endsWith(".") ? stop(text) : rich(text);
}

const tileHeading = "h-card";

/** Handoff cells: an open strip on hairlines; the QBricks cell is the one soft highlight. */
/** Below lg the four stages sit two by two (arrows hidden); from lg they run in one line. */
const handoffCell = "border-t border-black/10 py-6 first:border-t-0 lg:border-t-0 lg:px-5 lg:py-5 xl:px-6";

export function CapabilityOverview({ content, diagram }: { content: CapabilityContent; diagram?: ReactNode }) {
  const Scene = scenes[content.scene];
  const sceneProps: SceneProps = { badge: content.sceneBadge, logo: content.partnerLogo, logoAlt: content.partner };

  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      {/* Hero */}
      <section className="page-hero bg-white pb-16 lg:pb-24">
        <div className="container-x">
          <Link
            href="/resources"
            className="group mb-10 inline-flex items-center gap-2 text-sm font-semibold text-q-gray-600 transition-colors hover:text-q-ink"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Resources
            <span className="text-q-gray-600">/</span>
            <span className="text-q-gray-700">Capability overview</span>
          </Link>

          <div className="grid-12 items-center gap-y-10">
            <div className="lg:col-span-6">
              <p className="eyebrow mb-5">{brand(content.eyebrow)}</p>
              <h1 className="h-display text-balance">Trusted data, before it reaches {content.partner}.</h1>
              <p className="lede mt-6 max-w-2xl [text-wrap:pretty] sm:mt-8">{rich(content.heroIntro)}</p>
              <div className="mt-9 flex flex-col items-stretch gap-3 whitespace-nowrap sm:flex-row sm:items-center sm:gap-4">
                <Link href="/contact" className="btn-primary group">
                  Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/product" className="btn-secondary">
                  Explore the platform
                </Link>
              </div>
            </div>

            <div className="tile p-5 sm:p-7 lg:col-span-6">
              <div className="relative h-[300px] sm:h-[340px]">
                <Scene {...sceneProps} />
              </div>
            </div>
          </div>

          {/* The handoff: one strip on hairlines, read left to right; the QBricks stage carries the highlight. */}
          <p className="eyebrow mb-5 mt-20 lg:mt-28">{brand(content.handoffLabel)}</p>
          <Reveal className="grid border-y border-black/10 md:grid-cols-2 md:gap-x-8 lg:grid-cols-[1fr_auto_1.1fr_auto_1fr_auto_1.1fr] lg:items-stretch lg:gap-x-0 lg:py-3">
            <div className={`${handoffCell} lg:!pl-0`}>
              <p className="mb-3 text-sm font-semibold text-q-gray-600">Systems of record</p>
              <ul className="space-y-1.5">
                {content.handoff.sourceItems.map((item) => (
                  <li key={item} className="font-display text-[1.05rem] font-medium tracking-tight text-q-ink">
                    {brand(item)}
                  </li>
                ))}
              </ul>
            </div>
            <FlowArrow />
            <div className="relative my-3 rounded-2xl bg-q-panel px-5 py-6 lg:my-0 lg:py-5 xl:px-6">
              <span className="mark mb-4" aria-hidden="true" />
              <p className="mb-3 font-display text-lg leading-none">
                <QBricksText />
              </p>
              <ul className="space-y-1.5">
                {content.handoff.qbricksItems.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[15px] text-q-gray-800">
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-q-brand-ember" /> {brand(item)}
                  </li>
                ))}
              </ul>
              {/* First mention of local compute on these pages: linked to its page. */}
              <Link
                href="/product/bring-your-own-cloud"
                className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-q-brand-deep underline-offset-4 hover:underline"
              >
                Local compute
              </Link>
            </div>
            <FlowArrow />
            <div className={`${handoffCell} flex flex-col items-start justify-center lg:items-center lg:text-center`}>
              <p className="text-sm text-q-gray-600">data product</p>
              <p className="mt-1 font-display text-2xl font-medium tracking-tight text-q-ink">governed</p>
              <p className="mt-2 text-xs font-semibold text-q-brand-deep">{brand(content.handoff.productTags)}</p>
            </div>
            <FlowArrow />
            <div className={`${handoffCell} lg:!pr-0`}>
              <div className="mb-3 flex h-6 items-center">
                {content.partnerLogo ? (
                  <Image src={content.partnerLogo} alt={content.partner} width={120} height={24} className="h-5 w-auto object-contain" />
                ) : (
                  <p className="font-display text-lg font-medium text-q-ink">{brand(content.partner)}</p>
                )}
              </div>
              <ul className="space-y-1.5">
                {content.handoff.partnerItems.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[15px] text-q-gray-800">
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-q-gray-600" /> {brand(item)}
                  </li>
                ))}
              </ul>
              <span className="mt-3 inline-block rounded-full bg-q-panel px-3 py-1 text-xs font-semibold text-q-gray-600">
                {brand(content.handoff.partnerTag)}
              </span>
            </div>
          </Reveal>

          {/* Pillars */}
          <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-5">
            {content.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <Reveal key={pillar.title} delay={index * 0.06} className="h-full">
                  <div className="tile h-full p-7 md:max-lg:grid md:max-lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:max-lg:gap-x-8 lg:p-8">
                    <div className="mb-6 flex items-center gap-3 md:max-lg:row-span-2 md:max-lg:mb-0 md:max-lg:self-start">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-q-brand-deep">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="eyebrow">{rich(pillar.kicker)}</span>
                    </div>
                    <h3 className={`${tileHeading} md:max-lg:col-start-2`}>{rich(pillar.title)}</h3>
                    <p className="mt-3 leading-relaxed text-q-gray-700 md:max-lg:col-start-2">{rich(pillar.text)}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* The gap: heading on the left, the argument on the right. */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <Reveal className="grid-12 gap-y-6">
            <div className="lg:col-span-6">
              <p className="eyebrow mb-4">{brand(content.gap.eyebrow)}</p>
              <h2 className="h-section">{heading(content.gap.title)}</h2>
            </div>
            <p className="max-w-[42rem] text-lg leading-relaxed text-q-gray-700 lg:col-span-5 lg:col-start-8 lg:pt-12">{rich(content.gap.text)}</p>
          </Reveal>
        </div>
      </section>

      {/* What QBricks does: the page's grey band. Steps on a hairline with red dots, as on the product pages. */}
      <section className="band-panel section-y">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">
              What <QBricksText /> does
            </p>
            <h3 className="h-section max-w-4xl">{rich(content.stepsTitle)}</h3>
            <p className="lede mt-5 max-w-3xl lg:mt-6">
              Four steps, one continuous flow, running on local compute, with a data contract enforced at every handoff.
            </p>
          </Reveal>

          <ol className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-10">
            {content.steps.map((step, index) => (
              <li key={step.title}>
                <p className="font-display text-[2.75rem] font-light leading-none tracking-[-0.04em] text-q-brand-ember">
                  <span className="sr-only">Step </span>0{index + 1}
                </p>
                <div className="relative mt-5 border-t border-black/10" aria-hidden="true">
                  <span className="absolute -top-[4.5px] left-0 h-2 w-2 rounded-full bg-q-brand" />
                </div>
                <div>
                  <h4 className="h-card mt-5">{rich(step.title)}</h4>
                  <p className="mt-2 leading-relaxed text-q-gray-700">{rich(step.text)}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid-12 mt-16 gap-y-8 lg:mt-24 lg:items-center">
            <p className="max-w-[42rem] text-lg leading-relaxed text-q-gray-700 lg:col-span-5">{rich(content.computeNote)}</p>

            <Reveal className="tile px-7 py-9 sm:px-10 sm:py-11 lg:col-span-7 lg:px-12 lg:py-12">
              <span className="mark mb-6" aria-hidden="true" />
              <p className="eyebrow">The outcome</p>
              <p className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.5rem)] font-medium leading-[1.12] tracking-tight text-q-ink">{brand(content.outcome)}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Partner flow diagram */}
      {diagram}

      {/* How QBricks fits */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">
              How <QBricksText /> fits
            </p>
            <h2 className="h-section max-w-5xl">{heading(content.fits.title)}</h2>
            <p className="lede mt-5 max-w-3xl lg:mt-6">{rich(content.fits.intro)}</p>
          </Reveal>

          {/* The division of labour: the QBricks side on the soft tile, the partner side on the page, same rhythm. */}
          <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-5">
            <Reveal className="h-full">
              <div className="tile h-full px-7 py-9 sm:px-10 sm:py-11">
                <span className="mark mb-6" aria-hidden="true" />
                <p className="eyebrow">Upstream, production</p>
                <h3 className="mt-3 font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-tight tracking-tight text-q-ink">
                  <QBricksText /> handles
                </h3>
                <ul className="mt-6 divide-y divide-black/10 border-t border-black/10 lg:mt-8">
                  {content.fits.qbricksHandles.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-4 text-lg leading-snug text-q-gray-700">
                      <span className="font-display font-medium text-q-brand-ember" aria-hidden="true">
                        +
                      </span>
                      <span>{rich(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="h-full">
              <div className="h-full px-0 py-9 sm:py-11 lg:px-10">
                <span className="mb-6 block h-[2px] w-10 bg-black/15" aria-hidden="true" />
                <p className="eyebrow text-q-gray-600">Downstream, consumption</p>
                {content.partnerLogo ? (
                  <p className="mt-3 flex h-[clamp(2.1rem,3.4vw,3rem)] items-center gap-3 font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-tight tracking-tight text-q-ink">
                    <Image src={content.partnerLogo} alt={content.partner} width={160} height={32} className="h-7 w-auto object-contain" />
                    <span>handles</span>
                  </p>
                ) : (
                  <h3 className="mt-3 font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-tight tracking-tight text-q-ink">
                    {brand(content.fits.partnerHandlesTitle)}
                  </h3>
                )}
                <ul className="mt-6 divide-y divide-black/10 border-t border-black/10 lg:mt-8">
                  {content.fits.partnerHandles.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-4 text-lg leading-snug text-q-gray-700">
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-q-gray-600" aria-hidden="true" />
                      <span>{rich(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* The closing line, anchored like every Statement: hairline with the red index mark. */}
          <Reveal className="mt-14 lg:mt-20">
            <div className="rule-top pt-8">
              <p className="max-w-5xl font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.15] tracking-[-0.02em] text-q-ink">{rich(content.fits.complementary)}</p>
            </div>
          </Reveal>

          {/* Two closing points, ruled with the red index mark: no second pair of boxes. */}
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:mt-16">
            {content.fits.cards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.06} className="h-full">
                <article className="rule-top h-full pt-7">
                  <p className="eyebrow">{rich(card.kicker)}</p>
                  <h3 className={`mt-3 ${tileHeading}`}>{rich(card.title)}</h3>
                  <p className="mt-3 max-w-[42rem] leading-relaxed text-q-gray-700">{rich(card.text)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        heading={content.fits.closing}
        primary={{ label: "Request a demo", href: "/contact" }}
        secondary={{ label: "More resources", href: "/resources" }}
      />
    </main>
  );
}

function FlowArrow() {
  return (
    <div className="hidden items-center justify-center px-1 lg:flex" aria-hidden="true">
      <ArrowRight className="h-5 w-5 text-q-brand-ember" />
    </div>
  );
}

