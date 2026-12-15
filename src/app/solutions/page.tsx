import { Fragment } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageHero, Section, SectionHead } from "@/components/sections/Blocks";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { stop } from "@/components/ui/rich";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { useCases } from "./data";

// Site v2 (Dec 2026): the live site's Data products page, moved to /solutions as Use Cases.
// Words as on the live site, apart from the eyebrow; the solutions-page links and "All solutions" button are gone.
// Look follows the Dec 2026 redesign.

export const metadata = pageMeta({
  title: "Use Cases",
  description:
    "Five banking use cases and the contracted data products QBricks builds for each: risk data and regulatory reporting, AML transaction monitoring, credit risk, Customer 360 and reference data.",
  path: "/solutions",
});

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

export default function UseCasesPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "Use Cases" }]}
        title="Five use cases. One data foundation."
        sub="From regulatory reporting to revenue, these are the five places banks get the most from governed data. QBricks builds the data products once, and every engine, model and report reuses them."
        image="/assets/brand/hero-data-products.webp"
      />

      {/* The Top 5 */}
      <Section>
        <SectionHead eyebrow="The Top 5" heading="Five use cases, crucial for the running of a financial organisation." />

        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-5">
          {useCases.map((uc, i) => (
            <li key={uc.id} className={i < 2 ? "lg:col-span-3" : i === useCases.length - 1 ? "md:col-span-2 lg:col-span-2" : "lg:col-span-2"}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <Link href={`#${uc.id}`} className="tile group flex h-full flex-col p-7 transition-colors hover:bg-q-panel-hover sm:p-9 lg:p-10">
                  <span className={`stat ${i < 2 ? "lg:text-[5.5rem]" : ""}`}>{uc.number}</span>
                  <div className={i < 2 ? "mt-8 lg:mt-12" : "mt-8"}>
                    <h3 className={`${i < 2 ? "h-sub" : "h-card lg:text-[1.5rem]"} transition-colors group-hover:text-q-brand-deep`}>{brand(uc.title)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-q-gray-600">{brand(uc.scope)}</p>
                  </div>
                  <p className="mt-5 max-w-lg leading-relaxed text-q-gray-700">{brand(uc.oneLiner)}</p>
                  <span className="mt-auto flex items-center justify-between gap-4 pt-8">
                    <span className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-q-brand-deep">{uc.value}</span>
                    <ArrowDown className="h-4 w-4 shrink-0 text-q-brand-deep transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-10 lg:mt-12">
          <span className="mb-4 block w-10 border-t border-black/15" aria-hidden="true" />
          <p className="max-w-4xl text-sm leading-relaxed text-q-gray-600">
            Shared foundation: use cases 1, 2 and 5 reuse the same entity resolution (provided by Quantexa), lineage and data quality controls. On the watch list: ESG data for CSRD and SFDR.
          </p>
        </div>
      </Section>

      {/* One section per use case: white and grey bands alternate, so each reads as its own chapter. */}
      {useCases.map((uc, i) => (
        <Section key={uc.id} id={uc.id} tone={i % 2 === 1 ? "panel" : "white"}>
          <div className="grid-12 gap-y-6">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow mb-4">
                {uc.number} · {uc.value}
              </p>
              <h2 className="h-section">{brand(uc.title)}</h2>
              <p className="mt-5 text-q-gray-600">{brand(uc.scope)}</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:pt-10">
              <p className="mb-3 font-semibold text-q-ink">
                How <QBricksText /> supports it
              </p>
              <p className="max-w-[42rem] text-lg leading-relaxed text-q-gray-700">{brand(uc.support)}</p>
            </Reveal>
          </div>

          <Reveal className="mt-12 lg:mt-16">
            <div className="tile px-7 py-9 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
              <p className="mb-8 font-semibold text-q-ink lg:mb-10">Sample data products</p>
              <div className="grid gap-y-10 md:grid-cols-3 md:gap-x-8 md:gap-y-0 lg:gap-x-12">
                {uc.products.map((product) => (
                  <div key={product.name} className="rule-top md:grid md:[grid-row:span_2] md:[grid-template-rows:subgrid]">
                    <h3 className="h-card">{brand(product.name)}</h3>
                    <p className="mt-3 leading-relaxed text-q-gray-700">{keepTogether(product.text, "model-risk")}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Section>
      ))}

      {/* Close */}
      <Section>
        <div className="grid-12 gap-y-10 lg:items-stretch">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="eyebrow mb-4">One foundation</p>
            <h2 className="h-section lg:text-[clamp(1.875rem,3vw,2.75rem)]">{stop("Build the data products once.\nEvery use case reuses them.")}</h2>
            <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
              A resolved party and the reference data sit under every use case, so the second one starts from products that already exist. <QBricksText /> contracts, reconciles, versions and proves them; your engines, platforms and models stay where they are.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link href="/contact" className="btn-primary group">
                Talk to us about your use case <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <Reveal className="tile relative min-h-[15rem] sm:min-h-[20rem] lg:col-span-6 lg:col-start-7 lg:min-h-[32rem]">
            <Image
              src="/assets/brand/section-features.webp"
              alt=""
              aria-hidden="true"
              fill
              sizes="(min-width: 1024px) 680px, 100vw"
              className="tile-img object-cover object-right-top"
            />
          </Reveal>
        </div>
      </Section>
    </main>
  );
}
