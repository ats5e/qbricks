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
      {/* Hero */}
      <section className="page-hero pb-14 md:pb-20">
        <div className="container-x text-center">
          <p className="eyebrow mb-6">Illustrative cost calculator</p>
          <h1 className="h-display mx-auto max-w-5xl">
            Re-allocate your data remediation team to more rewarding activities
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl">
            Model the saving on your own numbers across the four cost lines an organisation carries to keep data fit for use.
          </p>
          <p className="tile mx-auto mt-8 max-w-2xl px-6 py-4 text-sm font-medium leading-relaxed text-q-gray-700 lg:rounded-[1.25rem]">
            These numbers are indicative and illustrative only. Actual results may vary depending on a client&apos;s individual environment.
          </p>
        </div>
      </section>

      {/* Cost lines */}
      <section className="section-y-sm border-t border-black/5 bg-white">
        <div className="container-x">
          <div className="mb-10 md:mb-14">
            <h2 className="h-section">Where <QBricksText /> takes cost out</h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700">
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
