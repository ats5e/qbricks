import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import CostLines from "./CostLines";
import Calculator from "./Calculator";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";
import { CTA } from "@/lib/story";

export const metadata = pageMeta({
  title: "Cost calculator: model the saving on your numbers",
  description:
    "Model what moving data work to QBricks could save across four cost lines, compute included. Enter your own figures. Savings are shown before our fee.",
  path: "/resources/cost-calculator",
});

const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline";

export default function CostCalculatorPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="page-hero pb-14 md:pb-20">
        <div className="container-x text-center">
          <p className="eyebrow mb-6">Illustrative cost calculator</p>
          <h1 className="h-display mx-auto max-w-5xl">Model the saving on your own numbers.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl">
            Keeping data fit for use costs an organisation in four places. Put your own figures in each and see what moving that work to <QBricksText /> could change.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
            <Link href={CTA.href} className="btn-primary group w-full sm:w-auto">
              {CTA.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href="#calculator" className={textLink}>
              Start with your numbers <ArrowDown className="h-4 w-4" />
            </a>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-q-gray-600">
            These numbers are indicative and illustrative only. What you would save depends on your own environment. Savings are shown before the <QBricksText /> fee, a gain share: a share of what you save.
          </p>
        </div>
      </section>

      {/* Calculator: the tool comes first, the explanation of each line after it */}
      <section id="calculator" className="section-y-sm scroll-mt-24 border-t border-black/5 bg-white">
        <div className="container-x">
          <Calculator />
        </div>
      </section>

      {/* The four cost lines */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="mb-10 grid items-end gap-x-16 gap-y-5 md:mb-14 lg:grid-cols-[1.1fr_0.9fr]">
            <h2 className="h-section">What the four cost lines mean.</h2>
            <p className="max-w-xl text-lg leading-relaxed text-q-gray-700 lg:pb-1.5">
              What each one costs today, and what changes when the work moves to <QBricksText />.
            </p>
          </div>
          <CostLines />
        </div>
      </section>

      <ClosingCta secondary />
    </main>
  );
}
