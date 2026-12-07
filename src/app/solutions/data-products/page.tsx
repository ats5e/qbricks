import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";
import { CTA, SECONDARY_CTA } from "@/lib/story";
import { useCases } from "./data";

export const metadata = pageMeta({
  title: "Data products for financial services",
  description:
    "Sample data products for risk data and regulatory reporting, AML transaction monitoring, credit risk, Customer 360 and reference data.",
  path: "/solutions/data-products",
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

export default function DataProductsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5 page-hero pb-[max(22vw,172px)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src="/assets/brand/hero-data-products.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>
        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">
            <Link href="/solutions" className="hover:underline">
              Use cases
            </Link>{" "}
            · Data products
          </p>
          <h1 className="h-display mx-auto max-w-4xl">Five data products. One data foundation.</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl md:text-2xl">
            From regulatory reporting to revenue, these are five places a bank can get the most from governed data. <QBricksText /> builds the data products once, and every engine, model and report reuses them.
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
      </section>

      {/* The top five */}
      <section className="border-b border-black/5 bg-white section-y-sm">
        <div className="container-x">
          <p className="eyebrow mb-3">The top five</p>
          <h2 className="h-section max-w-5xl">Five data products, crucial for the running of a financial organisation.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700">
            A data product is a clean, approved data set that carries its rules, quality score and history. The outcome beside each one is the aim, not a measured result.
          </p>

          <ol className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {useCases.map((uc) => (
              <li key={uc.id}>
                <Link
                  href={`#${uc.id}`}
                  className="group grid grid-cols-[3.75rem_minmax(0,1fr)] gap-x-4 gap-y-3 py-7 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1fr)_10.5rem] md:items-center md:gap-x-8 lg:py-9"
                >
                  <span className="font-display text-[2.75rem] font-light leading-none tracking-[-0.04em] text-q-brand-ember md:text-[3.5rem]">{uc.number}</span>
                  <div>
                    <h3 className="font-display text-xl font-medium leading-tight tracking-tight text-q-ink transition-colors group-hover:text-q-brand-deep md:text-2xl">{brand(uc.title)}</h3>
                    <p className="mt-2 text-sm text-q-gray-500">{brand(uc.scope)}</p>
                  </div>
                  <p className="col-start-2 leading-relaxed text-q-gray-700 md:col-start-auto">{brand(uc.oneLiner)}</p>
                  <span className="col-start-2 justify-self-start rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-q-brand-deep md:col-start-auto md:justify-self-end">
                    {uc.value}
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-sm leading-relaxed text-q-gray-500">
            Shared foundation: several of the five reuse the same entity resolution, lineage and data quality controls. On the watch list: ESG data for CSRD and SFDR.
          </p>
        </div>
      </section>

      {/* One section per data product area */}
      {useCases.map((uc) => (
        <section key={uc.id} id={uc.id} className="scroll-mt-28 border-b border-black/5 bg-white section-y-sm">
          <div className="container-x">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div>
                <p className="eyebrow mb-3">
                  {uc.number} · {uc.value}
                </p>
                <h2 className="h-section">{brand(uc.title)}</h2>
                <p className="mt-5 text-sm text-q-gray-500">{brand(uc.scope)}</p>
                {uc.related.length > 0 && (
                  <p className="mt-3 text-sm text-q-gray-500">
                    On the use cases page:{" "}
                    {uc.related.map((r, i) => (
                      <span key={r.href}>
                        {i > 0 && " · "}
                        <Link href={r.href} className="whitespace-nowrap font-semibold text-q-brand-deep hover:underline">
                          {r.label}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
              </div>
              <div className="lg:pt-8">
                <p className="mb-3 text-sm font-semibold text-q-gray-500">
                  How <QBricksText /> supports it
                </p>
                <p className="text-lg leading-relaxed text-q-gray-700">{brand(uc.support)}</p>
              </div>
            </div>

            <div className="mt-12 lg:mt-16">
              <p className="mb-5 text-sm font-semibold text-q-gray-500">Sample data products</p>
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
          </div>
        </section>
      ))}

      {/* Why data products: built once, reused (David's copy, kept; the buttons moved to the shared closing block) */}
      <section className="bg-white section-y-sm">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-8 md:p-12 lg:p-16">
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block" aria-hidden="true">
              {/* One smooth fade: the image is masked so it runs out into the white card. */}
              <Image
                src="/assets/brand/section-features.webp"
                alt=""
                fill
                className="object-cover object-right-top [mask-image:linear-gradient(to_right,transparent,black_55%)]"
                sizes="(min-width: 1024px) 60vw, 1px"
              />
            </div>
            <div className="relative z-10 max-w-xl lg:max-w-[26rem] xl:max-w-xl">
              <p className="eyebrow mb-3">One foundation</p>
              <h2 className="h-sub">
                <span className="block">Build the data products once.</span>
                <span className="block">Each of the five reuses them.</span>
              </h2>
              <p className="mt-6 leading-relaxed text-q-gray-700">
                The same resolved party and reference data sit under several of the five, so the second one starts from products that already exist. <QBricksText /> contracts, reconciles, versions and proves them; your engines, platforms and models stay where they are.
              </p>
              <p className="mt-8">
                <Link href="/solutions" className="inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline">
                  See the use cases <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
