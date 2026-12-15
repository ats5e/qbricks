import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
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
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5 page-hero pb-[max(22vw,172px)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src="/assets/brand/hero-data-products.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>
        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">Use Cases</p>
          <h1 className="h-display mx-auto max-w-4xl">Five use cases. One data foundation.</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl md:text-2xl">
            From regulatory reporting to revenue, these are the five places banks get the most from governed data. <QBricksText /> builds the data products once, and every engine, model and report reuses them.
          </p>
        </div>
      </section>

      {/* The Top 5 */}
      <section className="border-b border-black/5 bg-white section-y-sm">
        <div className="container-x">
          <p className="eyebrow mb-3">The Top 5</p>
          <h2 className="h-section">{stop("Five use cases, crucial for the running of a financial organisation.")}</h2>

          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-5">
            {useCases.map((uc, i) => (
              <li key={uc.id} className={i < 2 ? "lg:col-span-3" : i === useCases.length - 1 ? "md:col-span-2 lg:col-span-2" : "lg:col-span-2"}>
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <Link
                    href={`#${uc.id}`}
                    className="tile group flex h-full flex-col px-6 py-8 transition-colors hover:bg-q-panel-hover sm:px-9 sm:py-10 lg:px-10"
                  >
                    <span className="font-display text-[clamp(3.25rem,6.2vw,5.5rem)] font-light leading-none tracking-[-0.04em] text-q-brand-ember">{uc.number}</span>
                    <div className="mt-6">
                      <h3 className="font-display text-2xl font-medium leading-tight tracking-tight text-q-ink transition-colors group-hover:text-q-brand-deep lg:text-[1.75rem]">{brand(uc.title)}</h3>
                      <p className="mt-2 text-q-gray-500">{brand(uc.scope)}</p>
                    </div>
                    <p className="mt-5 max-w-lg leading-relaxed text-q-gray-700">{brand(uc.oneLiner)}</p>
                    <span className="mt-auto block pt-7">
                      <span className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-q-brand-deep shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_24px_-12px_rgba(0,0,0,0.12)]">
                        {uc.value}
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-sm leading-relaxed text-q-gray-500">
            Shared foundation: use cases 1, 2 and 5 reuse the same entity resolution (provided by Quantexa), lineage and data quality controls. On the watch list: ESG data for CSRD and SFDR.
          </p>
        </div>
      </section>

      {/* One section per use case */}
      {useCases.map((uc) => (
        <section key={uc.id} id={uc.id} className="scroll-mt-28 border-b border-black/5 bg-white section-y-sm">
          <div className="container-x">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div>
                <p className="eyebrow mb-3">
                  {uc.number} · {uc.value}
                </p>
                <h2 className="h-section">{brand(uc.title)}</h2>
                <p className="mt-5 text-q-gray-500">{brand(uc.scope)}</p>
              </div>
              <div className="lg:pt-8">
                <p className="mb-3 font-semibold text-q-ink">
                  How <QBricksText /> supports it
                </p>
                <p className="text-lg leading-relaxed text-q-gray-700">{brand(uc.support)}</p>
              </div>
            </div>

            <Reveal className="mt-10 lg:mt-14">
              <div className="tile px-6 py-8 sm:px-9 sm:py-10 lg:px-10 lg:py-12">
                <p className="mb-6 font-semibold text-q-ink lg:mb-8">Sample data products</p>
                <div className="grid gap-y-8 md:grid-cols-3 md:gap-x-8 md:gap-y-0 lg:gap-x-12">
                  {uc.products.map((product) => (
                    <div
                      key={product.name}
                      className="border-t border-black/10 pt-6 md:grid md:[grid-row:span_2] md:[grid-template-rows:subgrid]"
                    >
                      <h3 className="font-display text-xl font-medium leading-tight tracking-tight text-q-ink md:text-2xl">{brand(product.name)}</h3>
                      <p className="mt-3 leading-relaxed text-q-gray-700 md:mt-4">{keepTogether(product.text, "model-risk")}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      {/* Close */}
      <section className="bg-white section-y-sm">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-center">
              <p className="eyebrow mb-3">One foundation</p>
              <h2 className="h-section">{stop("Build the data products once.\nEvery use case reuses them.")}</h2>
              <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
                A resolved party and the reference data sit under every use case, so the second one starts from products that already exist. <QBricksText /> contracts, reconciles, versions and proves them; your engines, platforms and models stay where they are.
              </p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <Link href="/contact" className="btn-primary group">
                  Talk to us about your use case <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <Reveal className="tile relative min-h-[15rem] sm:min-h-[20rem] lg:min-h-[30rem]">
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
        </div>
      </section>
    </main>
  );
}
