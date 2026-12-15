import CostLines from "./CostLines";
import Calculator from "./Calculator";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Where QBricks takes cost out",
  description:
    "An illustrative cost calculator: model where QBricks takes cost out of your data estate on your own numbers.",
  path: "/resources/cost-calculator",
  absolute: true,
});

export default function CostCalculatorPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero: centred, as the other centred heroes; the caveat as a quiet note under a short hairline. */}
      <section className="page-hero pb-16 md:pb-20 lg:pb-24">
        <div className="container-x text-center">
          <p className="eyebrow mb-5">Illustrative cost calculator</p>
          <h1 className="h-display mx-auto max-w-5xl text-balance">
            Re-allocate your data remediation team to more rewarding activities
          </h1>
          <p className="lede mx-auto mt-6 max-w-3xl [text-wrap:pretty] sm:mt-7">
            Model the saving on your own numbers across the four cost lines an organisation carries to keep data fit for use.
          </p>
          <span className="mx-auto mt-10 block w-10 border-t border-black/15" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-q-gray-600">
            These numbers are indicative and illustrative only. Actual results may vary depending on a client&apos;s individual environment.
          </p>
        </div>
      </section>

      {/* Cost lines: short heading left, the intro right (the split head used across the site). */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="grid-12 mb-10 gap-y-5 md:mb-14 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="h-section">Where <QBricksText /> takes cost out</h2>
            </div>
            <p className="lede max-w-xl lg:col-span-5 lg:pb-1">
              Four cost lines an organisation carries to keep data fit for use, removed or collapsed.
            </p>
          </div>
          <CostLines />
        </div>
      </section>

      {/* Calculator and CTA */}
      <section id="calculator" className="section-y-sm scroll-mt-24 border-t border-black/5 bg-white">
        <div className="container-x">
          <Calculator />
        </div>
      </section>
    </main>
  );
}
