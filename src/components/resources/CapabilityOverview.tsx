import { Fragment } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { CTA, SECONDARY_CTA, STEPS } from "@/lib/story";

/*
 * The one template behind the six platform pages
 * (/resources/qbricks-{fabric,snowflake,quantexa,cloudera,alteryx}).
 * Every page opens the same way and answers the same questions in the same
 * order: what QBricks does with this platform, who does what, why it helps,
 * how the data gets there, and the detail. Only the platform facts change.
 */

export type CapabilityContent = {
  /** Full platform name, as in the H1: "Microsoft Fabric". */
  partner: string;
  /** Short name for running text where it differs: "Fabric". */
  partnerShort?: string;
  partnerLogo: string;
  /** Completes "The data products QBricks builds ...". */
  delivers: string;
  /** What the platform is built to do, in one sentence. */
  builtFor: string;
  /** Step 4 on this platform. Our own and the platform's terms are explained here on first use. */
  deliver: string;
  /** What the platform's own compute, or people, are kept for. */
  keptFor: string;
  fits: {
    qbricksHandles: string[];
    partnerHandles: string[];
    complementary: string;
  };
  /** Two detail cards: governance, and open formats. */
  cards: { title: string; text: string }[];
};

/** The opening of the hero, the same on every platform page: where the data lands, then the compute line. */
function capabilityIntro(content: Pick<CapabilityContent, "delivers">) {
  return `The data products QBricks builds ${content.delivers}. The pipeline work you move runs on one machine in place of a cluster.`;
}

/** Meta description, the same on every platform page. Plain text, 155 characters or fewer for every platform. */
export function capabilityDescription(content: Pick<CapabilityContent, "partner">) {
  return `QBricks works with ${content.partner}. The pipeline work you move runs on one machine in place of a cluster, at a capped, fixed compute cost.`;
}

/** Stops a line break at the hyphen in one term; the characters are unchanged. */
function keepTogether(text: string, term: string) {
  if (!text.includes(term)) return brand(text);
  return text.split(term).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <span className="whitespace-nowrap">{term}</span>}
      {brand(part)}
    </Fragment>
  ));
}

function StepArrow() {
  return (
    <li className="flex items-center justify-center text-q-gray-400 sm:hidden xl:flex" aria-hidden="true">
      <ArrowDown className="h-5 w-5 xl:hidden" />
      <ArrowRight className="hidden h-5 w-5 xl:block" />
    </li>
  );
}

export function CapabilityOverview({ content }: { content: CapabilityContent }) {
  const short = content.partnerShort ?? content.partner;

  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      {/* What QBricks does with this platform */}
      <section className="page-hero border-b border-black/5 bg-white pb-16 lg:pb-20">
        <div className="container-x">
          <Link
            href="/integrations"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-q-gray-600 transition-colors hover:text-q-ink"
          >
            <ArrowLeft className="h-4 w-4" /> Integrations
          </Link>
          <div className="text-center">
            <Image
              src={content.partnerLogo}
              alt={content.partner}
              width={220}
              height={56}
              className="mx-auto mb-8 h-8 w-auto max-w-[11rem] object-contain"
            />
            <h1 className="h-display mx-auto max-w-4xl">
              <QBricksText /> works with {content.partner}.
            </h1>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-q-gray-700 sm:text-xl">{brand(capabilityIntro(content))}</p>
            <p className="mx-auto mt-4 max-w-3xl leading-relaxed text-q-gray-600 sm:text-lg">
              A data product is a clean, approved data set that carries its rules, quality score and history. Our aim is data ready in hours, not months of waiting on pipelines. Nothing is ripped out: {short} keeps doing what it does today.
            </p>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link href={CTA.href} className="btn-primary group">
                {CTA.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href={SECONDARY_CTA.href} className="btn-secondary">
                {SECONDARY_CTA.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who does what: does it replace what I run */}
      <section id="who-does-what" className="section-y-sm bg-white">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Who does what</p>
              <h2 className="h-section">
                What <QBricksText /> takes on, and what stays with {short}.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
                <QBricksText /> does not replace any part of {short}. The pipeline work you choose moves to EOS, our engine, and everything else stays where it is.
              </p>
              <p className="mt-4 leading-relaxed text-q-gray-600">{brand(content.fits.complementary)}</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:pt-10">
              <div>
                <h3 className="border-b border-black/10 pb-3 font-black text-q-ink">
                  <QBricksText /> takes on
                </h3>
                <ul className="divide-y divide-black/[0.08]">
                  {content.fits.qbricksHandles.map((item) => (
                    <li key={item} className="py-3 leading-snug text-q-gray-700">
                      {brand(item)}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="border-b border-black/10 pb-3 font-black text-q-ink">{short} keeps</h3>
                <ul className="divide-y divide-black/[0.08]">
                  {content.fits.partnerHandles.map((item) => (
                    <li key={item} className="py-3 leading-snug text-q-gray-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why it helps: why can I not do this with what I have */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Why it helps</p>
              <h2 className="h-section">{short} works best on data that is already checked.</h2>
            </div>
            <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">
              {content.builtFor} It works best when the data that reaches it is already clean, consistent and agreed. In most organisations, getting it there takes months of pipelines built by hand. <QBricksText /> takes on that part.
            </p>
          </div>
        </div>
      </section>

      {/* How the data gets there */}
      <section id="how-it-works" className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">How it works</p>
              <h2 className="h-section">From your core systems to {content.partner}, in four steps.</h2>
            </div>
            <p className="text-lg leading-relaxed text-q-gray-700 lg:pt-8">
              The first three steps are the same wherever the data is going. The rules in step two are ones you agree in advance, written down as a data contract. Only the last step changes with the platform.
            </p>
          </div>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)_1.5rem_minmax(0,1fr)_1.5rem_minmax(0,1.35fr)] xl:items-stretch">
            {STEPS.map((step, index) => {
              const last = index === STEPS.length - 1;
              return (
                <Fragment key={step.name}>
                  {index > 0 && <StepArrow />}
                  <li className={`rounded-3xl border bg-white p-6 ${last ? "border-q-brand/40" : "border-black/10"}`}>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-q-brand text-sm font-black text-white">{index + 1}</span>
                    <h3 className="mt-4 text-xl font-black tracking-tight text-q-ink">
                      {step.name}
                      {last && <span className="font-bold text-q-gray-600"> to {short}</span>}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-q-gray-600">{last ? keepTogether(content.deliver, "push-down") : brand(step.text)}</p>
                  </li>
                </Fragment>
              );
            })}
          </ol>
        </div>
      </section>

      {/* The detail */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <p className="eyebrow mb-3">In more detail</p>
          <h2 className="h-section max-w-3xl">Where the work runs, who governs what, and what format the data is in.</h2>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            <article className="premium-card p-7 md:p-8">
              <h3 className="text-[1.35rem] font-black leading-snug tracking-tight text-q-ink">Where the work runs</h3>
              <p className="mt-4 leading-relaxed text-q-gray-700">
                The pipeline work runs on EOS: one machine in place of a cluster, and it can run on compute you already own. The engine runs as a container inside your own environment, and your data never leaves it. {brand(content.keptFor)}
              </p>
            </article>
            {content.cards.map((card) => (
              <article key={card.title} className="premium-card p-7 md:p-8">
                <h3 className="text-[1.35rem] font-black leading-snug tracking-tight text-q-ink">{brand(card.title)}</h3>
                <p className="mt-4 leading-relaxed text-q-gray-700">{brand(card.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
