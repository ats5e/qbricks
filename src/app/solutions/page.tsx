import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { UseCases } from "@/components/interactive/UseCases";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";
import { CTA, SECONDARY_CTA } from "@/lib/story";

export const metadata = pageMeta({
  title: "Use cases",
  description:
    "What banks can use QBricks for: perpetual KYC and AMLR, AML, KYC, fraud and financial crime, master data and credit risk, with sample data products for each.",
  path: "/solutions",
});

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function UseCasesPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="border-b border-black/5 bg-white page-hero pb-16 lg:pb-20">
        <div className="container-x text-center">
          <p className="eyebrow mb-5">Use cases</p>
          <h1 className="h-display mx-auto max-w-4xl font-black tracking-tight text-q-ink">
            What banks can use <QBricksText /> for.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-q-gray-700">
            The same four steps (connect, check, build, deliver), pointed at the data behind each of these jobs.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href={CTA.href} className="btn-primary group">
              {CTA.label} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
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
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <p className="eyebrow mb-3">Data products</p>
              <h2 className="h-section">What gets built for each use case.</h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-lg leading-relaxed text-q-gray-700">
                Each use case runs on data products. A data product is a clean, approved data set that carries its rules, quality score and history. One level deeper, we set out sample data products for risk data and regulatory reporting, AML transaction monitoring, credit risk, Customer 360 and reference data.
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
