import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";

type UseCase = {
  id: string;
  label: string;
  pain: string;
  help: string;
  aim: string;
  dataProducts?: string;
};

// Anchor ids are linked from the homepage and the footer: do not rename them.
// The aims match the list on the homepage (src/app/page.tsx).
const cases: UseCase[] = [
  {
    id: "pkyc",
    label: "Perpetual KYC and AMLR",
    pain: "The EU AML Regulation (AMLR) applies from 10 July 2027. Know your customer (KYC) checks move towards continuous review: an event, such as a change of owner, must update the customer record. Expect supervisors to ask for the data behind each decision.",
    help: "QBricks streams every owner, sanctions and transaction change as it lands, in place of a nightly batch. Each change is checked against rules you agree in advance, written down as a data contract, and only the customers affected are recomputed.",
    aim: "Reviews triggered by risk, not the calendar, on current, traceable data.",
  },
  {
    id: "aml",
    label: "AML",
    pain: "Alerts and investigations are only as good as the data feeding them. Poor matching and unchecked data drive false positives.",
    help: "Every record is checked against its data contract before it lands, and QBricks keeps its lineage: a record of where each figure came from. Your monitoring tools work on data you can show to the regulator.",
    aim: "Fewer false positives, defensible investigations and lower cost.",
    dataProducts: "/solutions/data-products#aml",
  },
  {
    id: "kyc",
    label: "KYC",
    pain: "Customer data is fragmented across systems, so keeping KYC current is costly and prone to error.",
    help: "QBricks brings customer data from each core system together into data products: clean, approved data sets that carry their rules, quality score and history. They are checked against the same agreed rules on the way in. Each one carries its history, so a reviewer can see where a customer's details came from.",
    aim: "Faster onboarding, a reliable single view and a clean audit trail.",
  },
  {
    id: "fraud",
    label: "Fraud and financial crime",
    pain: "Fraud signals sit in separate systems. Weak links between them mean missed patterns and inflated false positives.",
    help: "QBricks shows how records in separate systems connect: the hierarchy, links and relationships across your data, such as which company owns which, with the lineage behind each one.",
    aim: "Stronger detection, fewer false positives and a clear audit trail.",
  },
  {
    id: "mdm",
    label: "Master data",
    pain: "Master data is the core record every system shares, such as customers and legal entities. Traditional master data management (MDM) is brittle and loses the business context needed for customer intelligence.",
    help: "QBricks holds the metadata (the description of your data and the rules it must meet) with the hierarchy, links and lineage behind each record, so each customer record keeps what it is linked to. QBricks works with Quantexa for entity resolution: working out which records refer to the same person or company.",
    aim: "Customer intelligence and cross-sell built on a single view you can trust.",
    dataProducts: "/solutions/data-products#customer-360",
  },
  {
    id: "credit-risk",
    label: "Credit risk",
    pain: "Credit risk depends on accurate, well-understood data with a clear record of where it came from. Regulators expect to see the working.",
    help: "QBricks keeps every accepted and rejected record with the rule that decided it, so risk teams can show where each figure in a model or report came from.",
    aim: "Defensible risk models and reporting, with the audit trail built in.",
    dataProducts: "/solutions/data-products#credit-risk",
  },
];

const label = "border-t border-black/10 pt-5 font-semibold text-q-ink";

/** The one list of use cases, on /solutions: the aim, the problem, what QBricks does. */
export function UseCases() {
  return (
    <section id="use-cases" className="section-y-sm bg-white">
      <div className="container-x">
        {/* One tile per use case. From lg up: name and aim on the left, then the problem and what QBricks does. */}
        <div className="grid gap-4 lg:gap-5">
          {cases.map((useCase) => (
            <Reveal key={useCase.id}>
              <article
                id={useCase.id}
                className="tile grid scroll-mt-28 gap-x-10 gap-y-8 px-6 py-8 sm:px-9 sm:py-10 md:grid-cols-2 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-12 lg:px-10 lg:py-12"
              >
                <div className="md:col-span-2 lg:col-span-1">
                  <h2 className="font-display text-[clamp(1.875rem,3.2vw,2.75rem)] font-medium leading-[1.05] tracking-tight text-q-ink">{useCase.label}</h2>
                  <p className="mt-6 font-semibold text-q-brand-deep lg:mt-8">The aim</p>
                  <p className="mt-2 max-w-md font-display text-xl font-medium leading-snug tracking-tight text-q-ink md:text-2xl">{useCase.aim}</p>
                  {useCase.dataProducts && (
                    <p className="mt-6">
                      <Link
                        href={useCase.dataProducts}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline"
                      >
                        See the sample data products <ArrowRight className="h-4 w-4" />
                      </Link>
                    </p>
                  )}
                </div>
                <div>
                  <p className={label}>The problem</p>
                  <p className="mt-3 leading-relaxed text-q-gray-700">{useCase.pain}</p>
                </div>
                <div>
                  <p className={label}>
                    What <QBricksText /> does
                  </p>
                  <p className="mt-3 leading-relaxed text-q-gray-700">{brand(useCase.help)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
