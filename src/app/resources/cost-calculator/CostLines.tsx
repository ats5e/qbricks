import { Plus } from "lucide-react";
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
    withText: "Pipeline work runs on EOS, our engine, on one machine in place of a cluster. After the first load it moves only what has changed. We estimate up to 85% less compute on each job you move.",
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

const label = "font-display text-lg font-medium tracking-tight text-q-ink";
const note = "mt-5 border-t border-black/10 pt-4 text-sm leading-relaxed text-q-gray-600";

export default function CostLines() {
  return (
    <div className="divide-y divide-black/10 border-y border-black/10">
      {costLines.map((line, index) => (
        <details key={line.id} open={index === 0} className="group [&_summary::-webkit-details-marker]:hidden">
          <summary className="grid cursor-pointer list-none grid-cols-[3.25rem_minmax(0,1fr)_auto] items-center gap-x-4 py-6 sm:grid-cols-[5.5rem_minmax(0,1fr)_auto] sm:gap-x-6 md:py-8">
            <span className="font-display text-[2.5rem] font-light leading-none tracking-tight text-q-brand-ember sm:text-[4rem]" aria-hidden="true">
              {line.id}
            </span>
            <h3 className="font-display text-xl font-medium leading-snug tracking-tight text-q-ink sm:text-2xl md:text-[1.75rem]">{line.title}</h3>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-q-brand-deep transition-colors duration-300 group-hover:border-black/25">
              <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" />
            </span>
          </summary>

          {/* Today and with QBricks side by side, divided by one hairline: no cards. */}
          <div className="grid gap-y-8 pb-9 sm:pl-[7rem] md:grid-cols-2 md:pb-12">
            <div className="md:border-r md:border-black/10 md:pr-10 lg:pr-14">
              <h4 className={label}>Today</h4>
              <p className="mt-3 text-base leading-relaxed text-q-gray-700">{line.todayText}</p>
              <p className={note}>
                Cost driver: <span className="font-semibold text-q-ink">{line.todayDriver}</span>
              </p>
            </div>
            <div className="border-t border-black/10 pt-8 md:border-t-0 md:pl-10 md:pt-0 lg:pl-14">
              <h4 className={label}>
                With <QBricksText />
              </h4>
              <p className="mt-3 text-base leading-relaxed text-q-gray-700">{brand(line.withText)}</p>
              <p className={note}>
                What the calculator counts: <span className="font-semibold text-q-brand-deep">{line.savingText}</span>
              </p>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
