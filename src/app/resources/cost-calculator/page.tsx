import { ArrowRight } from "lucide-react";
import CostLines from "./CostLines";
import Calculator from "./Calculator";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Cost calculator: model the saving on your own numbers",
  description:
    "An illustrative calculator for four cost lines an organisation carries to keep data fit for use. Enter your own figures. Savings shown are gross and leave out the QBricks fee.",
  path: "/resources/cost-calculator",
});

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function CostCalculatorPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="page-hero pb-16 md:pb-24">
        <div className="container-x text-center">
          <p className="eyebrow mb-6">Illustrative cost calculator</p>
          <h1 className="h-display mx-auto max-w-5xl">Model the saving on your own numbers.</h1>
          <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-q-gray-700 md:text-2xl">
            Keeping data fit for use costs an organisation in four places. Put your own figures in each and see what moving that work to <QBricksText /> could change.
          </p>
          <p className="mx-auto mt-6 max-w-2xl rounded-2xl border border-black/10 bg-black/[0.04] px-6 py-4 text-sm font-bold leading-relaxed text-q-gray-700">
            These numbers are indicative and illustrative only. Actual results may vary depending on a client&apos;s individual environment. Savings shown are gross: they leave out the <QBricksText /> fee.
          </p>
          <p className="mt-8">
            <a href="#calculator" className={textLink}>
              Open the calculator <ArrowRight className="h-4 w-4" />
            </a>
          </p>
        </div>
      </section>

      {/* The four cost lines */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="mb-12 max-w-3xl">
            <h2 className="h-sub">The four cost lines</h2>
            <p className="mt-4 text-lg text-q-gray-600">
              What each one costs today, and what changes when the work moves to <QBricksText />.
            </p>
          </div>
          <CostLines />
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="section-y scroll-mt-24 border-t border-black/5 bg-white">
        <div className="container-x">
          <Calculator />
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
