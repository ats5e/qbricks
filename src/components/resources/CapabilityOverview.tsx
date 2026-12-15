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

const tileHeading = "font-display text-[1.375rem] font-medium leading-snug tracking-tight text-q-ink lg:text-2xl";

export function CapabilityOverview({ content, diagram }: { content: CapabilityContent; diagram?: ReactNode }) {
  const Scene = scenes[content.scene];
  const sceneProps: SceneProps = { badge: content.sceneBadge, logo: content.partnerLogo, logoAlt: content.partner };

  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      {/* Hero */}
      <section className="page-hero border-b border-black/5 bg-white pb-16 lg:pb-24">
        <div className="container-x">
          <Link
            href="/resources"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-q-gray-600 transition-colors hover:text-q-ink"
          >
            <ArrowLeft className="h-4 w-4" /> Resources
            <span className="text-q-gray-500">/</span>
            <span className="text-q-gray-700">Capability overview</span>
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="eyebrow mb-6">{brand(content.eyebrow)}</p>
              <h1 className="h-display text-balance">Trusted data, before it reaches {content.partner}.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl">{rich(content.heroIntro)}</p>
              <div className="mt-9 flex flex-col items-stretch gap-3 whitespace-nowrap sm:flex-row sm:items-center sm:gap-4">
                <Link href="/contact" className="btn-primary group">
                  Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/product" className="btn-secondary">
                  Explore the platform
                </Link>
              </div>
            </div>

            <div className="tile p-5 sm:p-7">
              <div className="relative h-[300px] sm:h-[320px]">
                <Scene {...sceneProps} />
              </div>
            </div>
          </div>

          {/* The handoff */}
          <p className="eyebrow mb-5 mt-16 lg:mt-20">{brand(content.handoffLabel)}</p>
          <Reveal className="grid gap-3 md:grid-cols-[1fr_auto_1.1fr_auto_1fr_auto_1.1fr] md:items-stretch">
            <div className="rounded-[1.25rem] bg-q-panel p-5">
              <p className="mb-3 text-sm font-semibold text-q-gray-500">Systems of record</p>
              <ul className="space-y-1.5">
                {content.handoff.sourceItems.map((item) => (
                  <li key={item} className="font-display text-[1.05rem] font-medium tracking-tight text-q-ink">
                    {brand(item)}
                  </li>
                ))}
              </ul>
            </div>
            <FlowArrow />
            <div className="rounded-[1.25rem] border-2 border-q-brand bg-white p-5">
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
                className="mt-3 inline-block rounded-full bg-[#fdeceb] px-3 py-1 text-xs font-semibold text-q-brand-deep underline-offset-4 hover:underline"
              >
                Local compute
              </Link>
            </div>
            <FlowArrow />
            <div className="flex flex-col items-center justify-center rounded-[1.25rem] bg-q-panel p-5 text-center">
              <p className="text-sm text-q-gray-600">data product</p>
              <p className="mt-1 font-display text-2xl font-medium tracking-tight text-q-ink">governed</p>
              <p className="mt-2 text-xs font-semibold text-q-brand-deep">{brand(content.handoff.productTags)}</p>
            </div>
            <FlowArrow />
            <div className="rounded-[1.25rem] bg-q-panel p-5">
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
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-q-gray-500" /> {brand(item)}
                  </li>
                ))}
              </ul>
              <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-q-gray-600">
                {brand(content.handoff.partnerTag)}
              </span>
            </div>
          </Reveal>

          {/* Pillars */}
          <div className="mt-4 grid gap-4 md:grid-cols-3 lg:mt-5 lg:gap-5">
            {content.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <Reveal key={pillar.title} delay={index * 0.06} className="h-full">
                  <div className="tile h-full px-6 py-7 sm:px-8 sm:py-9">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-q-brand-deep">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="eyebrow">{rich(pillar.kicker)}</span>
                    </div>
                    <h3 className={tileHeading}>{rich(pillar.title)}</h3>
                    <p className="mt-3 leading-relaxed text-q-gray-700">{rich(pillar.text)}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* The gap, and what QBricks does */}
      <section className="section-y-sm bg-white">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-3">{brand(content.gap.eyebrow)}</p>
            <h2 className="h-section">{heading(content.gap.title)}</h2>
            <p className="mt-6 max-w-4xl text-lg leading-relaxed text-q-gray-700 lg:mt-8">{rich(content.gap.text)}</p>
          </Reveal>

          <div className="mt-16 lg:mt-24">
            <Reveal>
              <p className="eyebrow mb-3">
                What <QBricksText /> does
              </p>
              <h3 className="h-sub">{rich(content.stepsTitle)}</h3>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-q-gray-700">
                Four steps, one continuous flow, running on local compute, with a data contract enforced at every handoff.
              </p>
            </Reveal>

            {/* Numbered columns on hairlines, as on the homepage. */}
            <ol className="mt-10 grid border-t border-black/10 md:grid-cols-2 lg:mt-14 xl:grid-cols-4">
              {content.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-4 border-b border-black/10 py-7 md:block md:py-9 md:odd:border-r md:odd:pr-10 md:even:pl-10 xl:border-b-0 xl:border-r xl:!px-8 xl:pb-2 xl:first:!pl-0 xl:last:border-r-0 xl:last:!pr-0"
                >
                  <p className="font-display text-[3.25rem] font-light leading-none tracking-tight text-q-brand-ember md:text-[4rem]">
                    <span className="sr-only">Step </span>0{index + 1}
                  </p>
                  <div>
                    <h4 className="font-display text-2xl font-medium tracking-tight text-q-ink md:mt-6">{rich(step.title)}</h4>
                    <p className="mt-2 leading-relaxed text-q-gray-700">{rich(step.text)}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-10 max-w-4xl text-lg leading-relaxed text-q-gray-700 lg:mt-14">{rich(content.computeNote)}</p>

            <Reveal className="tile mt-10 border-l-4 border-q-brand px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
              <p className="eyebrow">The outcome</p>
              <p className="mt-4 font-display text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-tight tracking-tight text-q-ink">{brand(content.outcome)}</p>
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
            <p className="eyebrow mb-3">
              How <QBricksText /> fits
            </p>
            <h2 className="h-section">{heading(content.fits.title)}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 lg:mt-8">{rich(content.fits.intro)}</p>
          </Reveal>

          <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-5">
            <Reveal className="h-full">
              <div className="tile h-full border-t-4 border-q-brand px-6 py-8 sm:px-9 sm:py-10 lg:px-10">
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
              <div className="tile h-full px-6 py-8 sm:px-9 sm:py-10 lg:px-10">
                <p className="eyebrow text-q-gray-500">Downstream, consumption</p>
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
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-q-gray-500" aria-hidden="true" />
                      <span>{rich(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <p className="mt-10 max-w-4xl text-lg leading-relaxed text-q-gray-700 lg:mt-14">{rich(content.fits.complementary)}</p>

          <div className="mt-10 grid gap-4 lg:grid-cols-2 lg:gap-5">
            {content.fits.cards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.06} className="h-full">
                <article className="tile h-full px-6 py-8 sm:px-9 sm:py-10 lg:px-10">
                  <p className="eyebrow">{rich(card.kicker)}</p>
                  <h3 className={`mt-3 ${tileHeading}`}>{rich(card.title)}</h3>
                  <p className="mt-3 leading-relaxed text-q-gray-700">{rich(card.text)}</p>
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
    <div className="hidden items-center justify-center md:flex" aria-hidden="true">
      <ArrowRight className="h-5 w-5 text-q-brand-ember" />
    </div>
  );
}

