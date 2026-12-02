import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { brand } from "@/components/ui/QBricksText";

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
    label: "Perpetual KYC (pKYC) and AMLR",
    pain: "The EU AML Regulation (AMLR) applies from 10 July 2027. KYC becomes continuous: event-driven reviews must update the customer record, and supervisors will ask for the data behind every decision.",
    help: "QBricks streams every owner, sanctions and transaction change as it lands, checks it against rules you agree in advance, written down as a data contract in the Open Data Contract Standard (ODCS), and recomputes only the customers affected. The engine runs as a container inside your environment, and data never leaves your tenancy.",
    aim: "Reviews triggered by risk, not the calendar, on current, traceable data.",
  },
  {
    id: "aml",
    label: "AML",
    pain: "Alerts and investigations are only as good as the data feeding them. Poor matching and ungoverned data drive false positives.",
    help: "QBricks checks every record against its data contract and keeps its lineage, so your monitoring tools work on data you can show to the regulator.",
    aim: "Fewer false positives, defensible investigations and lower cost.",
    dataProducts: "/solutions/data-products#aml",
  },
  {
    id: "kyc",
    label: "KYC",
    pain: "Customer data is fragmented across systems, so keeping KYC current is costly and prone to error.",
    help: "QBricks checks customer data from each system of record against its data contract and builds it into data products, each carrying its lineage. Client data is resolved by our partner, Quantexa.",
    aim: "Faster onboarding, a reliable single view and a clean audit trail.",
  },
  {
    id: "fraud",
    label: "Fraud and financial crime",
    pain: "Fraud signals sit in separate systems. Weak links between them mean missed patterns and inflated false positives.",
    help: "QBricks shows hierarchy, linkages and complex relationships across your data, with full lineage. Entities are resolved by our partner, Quantexa.",
    aim: "Stronger detection, fewer false positives and a clear audit trail.",
  },
  {
    id: "mdm",
    label: "Master data",
    pain: "Traditional master data management (MDM) is brittle and loses the business context needed for customer intelligence.",
    help: "QBricks holds the metadata (the description of your data and the rules it must meet) with the hierarchy, linkages and lineage behind each record, so master data keeps its context.",
    aim: "Customer intelligence and cross-sell built on a single view you can trust.",
    dataProducts: "/solutions/data-products#customer-360",
  },
  {
    id: "credit-risk",
    label: "Credit risk",
    pain: "Credit risk depends on accurate, well-understood data with clear lineage. Regulators expect to see the working.",
    help: "QBricks checks every input against its data contract and keeps its lineage, so risk teams can show where each figure came from.",
    aim: "Defensible risk models and reporting, with the audit trail built in.",
    dataProducts: "/solutions/data-products#credit-risk",
  },
];

/** The one list of use cases, on /solutions: the problem, what QBricks does, the aim. */
export function UseCases() {
  return (
    <section id="use-cases" className="section-y-sm bg-white">
      <div className="container-x">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((useCase) => (
            <article key={useCase.id} id={useCase.id} className="premium-card flex scroll-mt-28 flex-col p-7 md:p-8">
              <h2 className="text-[1.35rem] font-black leading-snug tracking-tight text-q-ink">{useCase.label}</h2>
              <p className="mt-4 leading-relaxed text-q-gray-600">{useCase.pain}</p>
              <p className="mt-4 leading-relaxed text-q-ink">{brand(useCase.help)}</p>
              <div className="mt-auto pt-6">
                <div className="border-t border-black/10 pt-5">
                  <p className="text-sm font-bold text-q-brand-deep">The aim</p>
                  <p className="mt-1.5 font-bold leading-snug text-q-ink">{useCase.aim}</p>
                  {useCase.dataProducts && (
                    <p className="mt-4">
                      <Link
                        href={useCase.dataProducts}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline"
                      >
                        See the data products <ArrowRight className="h-4 w-4" />
                      </Link>
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
