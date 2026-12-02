import { ChevronDown } from "lucide-react";
import { QBricksText, brand } from "@/components/ui/QBricksText";

// The four cost lines the calculator models. "With QBricks" wording follows
// Context/website-overhaul-dec-2026/STRATEGY.md; no figure is stated here that the calculator does not ask the reader for,
// apart from the sitewide compute estimate, which keeps its "our estimate" label.
const costLines = [
  {
    id: "01",
    title: "Data remediation team",
    todayText: "A standing team you pay every month. Analysts and data stewards triage, reconcile and fix quality exceptions by hand. Backlogs grow faster than they clear.",
    todayDriver: "number of FTE × loaded cost per FTE",
    withText: "Every record is checked against its data contract, the rules you agreed in advance, before it lands. Anything that fails is stopped and shown to a person. Quality is enforced as the data comes in, not after, so the people who fixed exceptions by hand can move to other work.",
    savingText: "Remediation team cost reduced",
  },
  {
    id: "02",
    title: "Pipeline build and engineering",
    todayText: "Data engineers hand-build remediation and reconciliation pipelines for each source and each rule. Build cycles are long and day rates are high.",
    todayDriver: "person-weeks × day rate",
    withText: "QBricks builds the pipelines automatically, not by hand. The rules are written once, in the data contract, and the pipelines are generated from them.",
    savingText: "Hand-built engineering avoided (one-off and ongoing)",
  },
  {
    id: "03",
    title: "Build and processing compute",
    todayText: "Quality jobs spin up dedicated clusters and scan full data sets again on every run.",
    todayDriver: "cost per run × runs per year",
    withText: "Pipeline work runs on EOS, the engine inside QBricks, on one machine in place of a cluster. After the first load it moves only what has changed. Up to 85% less compute per job moved to EOS (our estimate).",
    savingText: "Processing compute reduced",
  },
  {
    id: "04",
    title: "Ongoing compute and maintenance",
    todayText: "Pipelines, clusters and rules need constant upkeep: re-runs, uptime, version maintenance. Every rule change is an engineering ticket.",
    todayDriver: "run and maintain cost per year",
    withText: "The engine runs as a container inside your environment. A rule change is a change to the data contract, approved by a person, not a pipeline re-engineered by hand.",
    savingText: "Run and maintain cost reduced",
  },
];

export default function CostLines() {
  return (
    <div className="mx-auto max-w-4xl divide-y divide-black/[0.08] border-y border-black/[0.08]">
      {costLines.map((line, index) => (
        <details key={line.id} open={index === 0} className="group [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-q-brand-ember">
            <div className="flex items-baseline gap-4">
              <span className="text-sm font-bold text-q-gray-500">{line.id}</span>
              <h3 className="text-xl font-bold text-q-ink md:text-2xl">{line.title}</h3>
            </div>
            <ChevronDown className="h-5 w-5 shrink-0 text-q-gray-600 transition-transform duration-300 group-open:rotate-180" />
          </summary>

          <div className="pb-8">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="premium-card p-6">
                <h4 className="font-bold text-q-ink">Today</h4>
                <p className="mt-3 text-sm leading-relaxed text-q-gray-700">{line.todayText}</p>
                <p className="mt-4 text-sm text-q-gray-600">
                  Cost driver: <span className="font-semibold text-q-gray-800">{line.todayDriver}</span>
                </p>
              </div>
              <div className="premium-card p-6">
                <h4 className="font-bold text-q-ink">
                  With <QBricksText />
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-q-gray-700">{brand(line.withText)}</p>
                <p className="mt-4 text-sm text-q-gray-600">
                  What the calculator counts: <span className="font-semibold text-q-brand-deep">{line.savingText}</span>
                </p>
              </div>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
