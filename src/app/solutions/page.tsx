import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { UseCases } from "@/components/interactive/UseCases";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { CTA, SECONDARY_CTA } from "@/lib/story";

export const metadata = pageMeta({
  title: "Use cases for banks: AML, KYC, fraud, credit risk",
  description:
    "What banks can use QBricks for: perpetual KYC and AMLR, AML, KYC, fraud, master data and credit risk. Every record checked, with the evidence kept.",
  path: "/solutions",
});

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function UseCasesPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden border-b border-black/5 page-hero pb-[max(22vw,172px)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src="/assets/brand/hero-why.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">Use cases</p>
          <h1 className="h-display mx-auto max-w-4xl">
            What banks can use <QBricksText /> for.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl md:text-2xl">
            Six areas where a bank has to get its data right and be able to prove it. In each one, <QBricksText /> checks every record, keeps the evidence and runs the pipeline work on EOS, our engine, with significantly less compute.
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

      <UseCases />

      {/* Depth: the data products behind the use cases */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
            <Reveal className="tile relative min-h-[15rem] sm:min-h-[20rem] lg:min-h-[28rem]">
              <Image
                src="/assets/brand/hero-data-products.webp"
                alt="A level row of clear glass cubes with a red cube at even intervals"
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="tile-img object-cover object-bottom"
              />
            </Reveal>
            <div className="flex flex-col justify-center">
              <p className="eyebrow mb-3">Data products</p>
              <h2 className="h-section">The data products behind the use cases.</h2>
              <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
                Each use case runs on data products. We set out sample data products for five areas of banking: risk data and regulatory reporting, AML transaction monitoring, credit risk, Customer 360 (one joined-up view of each customer) and reference data.
              </p>
              <p className="mt-6">
                <Link href="/solutions/data-products" className={textLink}>
                  See the sample data products <ArrowRight className="h-4 w-4" />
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
