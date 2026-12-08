import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { InfiniumLockup } from "@/components/ui/InfiniumLockup";
import { brand } from "@/components/ui/QBricksText";
import { CTA } from "@/lib/story";

// The same address as the contact page (src/app/contact/page.tsx).
const SALES_EMAIL = "sales@infinium.consulting";

// Mirrors the main navigation (How it works, Cost, EOS, Use cases, Resources, About);
// use case labels match the cards on /solutions.
const columns = [
  {
    title: "Product",
    links: [
      ["How it works", "/product"],
      ["CLEAR", "/product/clear"],
      ["Compute savings", "/product/compute-savings"],
      ["Cost calculator", "/resources/cost-calculator"],
      ["EOS", "/eos"],
      ["Streaming data", "/product/streaming-data"],
      ["Bring your own cloud", "/product/bring-your-own-cloud"],
      ["How it fits your platform", "/integrations"],
      ["Sustainability", "/sustainability"],
    ],
  },
  {
    title: "Agents and models",
    links: [
      ["Agents", "/product/agents"],
      ["Agentic Crew", "/product/agentic-crew"],
      ["Custom agents", "/product/custom-agents"],
      ["Machine learning", "/product/machine-learning"],
      ["Built-in ML models", "/product/built-in-ml-models"],
      ["Bring your own model", "/product/bring-your-own-model"],
    ],
  },
  {
    title: "Use cases",
    links: [
      ["All use cases", "/solutions"],
      ["Perpetual KYC and AMLR", "/solutions#pkyc"],
      ["AML", "/solutions#aml"],
      ["KYC", "/solutions#kyc"],
      ["Fraud and financial crime", "/solutions#fraud"],
      ["Master data", "/solutions#mdm"],
      ["Credit risk", "/solutions#credit-risk"],
      ["Data products", "/solutions/data-products"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["All resources", "/resources"],
      ["White papers", "/resources#white-papers"],
      ["Insights", "/resources#insights"],
      ["Video", "/resources/10-reasons-why"],
      ["Questions", "/resources#faq"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      [CTA.label, CTA.href],
      ["Privacy", "/privacy"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white pb-10 pt-16 lg:pt-24">
      <div className="container-x">
        <div className="mb-16 grid grid-cols-1 gap-14 lg:mb-24 lg:grid-cols-[1fr_2fr] lg:gap-12 xl:grid-cols-[0.8fr_3fr]">
          <div>
            <Link href="/" className="mb-6 inline-flex" aria-label="QBricks home">
              <Logo height={34} />
            </Link>
            <p className="max-w-sm leading-relaxed text-q-gray-600">
              {brand("QBricks runs your data pipelines, the jobs that get data ready for AI, on EOS, our own engine, which needs significantly less compute than a cluster.")}
            </p>
            <p className="mt-5">
              <a href={`mailto:${SALES_EMAIL}`} className="font-display text-xl font-medium tracking-tight text-q-ink underline decoration-black/15 decoration-1 underline-offset-[6px] transition-colors hover:decoration-q-brand">
                {SALES_EMAIL}
              </a>
            </p>
            <a
              href="https://infinium-technology.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="A product of Infinium. Engineering with context. Opens in a new tab."
              className="mt-12 flex w-fit flex-col items-start gap-2.5 transition-opacity hover:opacity-80"
            >
              <span className="text-sm text-q-gray-500">A product of</span>
              <InfiniumLockup className="text-[24px]" />
              <span className="text-sm text-q-gray-500">Engineering with context.</span>
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 sm:gap-x-8 xl:grid-cols-5">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="mb-5 border-b border-black/10 pb-4 text-sm text-q-gray-500">{column.title}</p>
                <ul className="space-y-3 text-[0.95rem] text-q-ink">
                  {column.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="transition-colors hover:text-q-brand-deep">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-black/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-q-gray-500">
            &copy; {new Date().getFullYear()}{" "}
            <a href="https://infinium-technology.com/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-q-ink">
              Infinium Consulting B.V.
            </a>{" "}
            All rights reserved.
          </p>
          <p className="text-sm text-q-gray-500">Amsterdam and Dubai</p>
        </div>
      </div>
    </footer>
  );
}
