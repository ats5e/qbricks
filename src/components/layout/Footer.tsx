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
      ["Cost calculator", "/resources/cost-calculator"],
      ["EOS", "/eos"],
      ["Machine learning", "/product/machine-learning"],
      ["Agents", "/product/agents"],
      ["How it fits your platform", "/integrations"],
      ["Sustainability", "/sustainability"],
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
    <footer className="relative overflow-hidden border-t border-black/5 bg-[#fbfbfb] pt-20 pb-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-q-brand/70 to-transparent" />

      <div className="container-x relative z-10">
        <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link href="/" className="mb-5 inline-flex" aria-label="QBricks home">
              <Logo height={32} />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-q-gray-500">
              {brand("QBricks runs your data pipelines, the jobs that get data ready for AI, on one machine in place of a cluster of many.")}
            </p>
            <p className="mt-4 text-sm text-q-gray-600">
              <a href={`mailto:${SALES_EMAIL}`} className="font-medium text-q-ink underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-q-brand">
                {SALES_EMAIL}
              </a>
            </p>
            <a
              href="https://infinium-technology.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="A product of Infinium. Engineering with context. Opens in a new tab."
              className="mt-10 flex w-fit flex-col items-start gap-2 transition-opacity hover:opacity-80"
            >
              <span className="text-xs font-medium text-q-gray-500">A product of</span>
              <InfiniumLockup className="text-[24px]" />
              <span className="text-xs text-q-gray-500">Engineering with context.</span>
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 sm:gap-x-8">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="mb-5 font-black text-q-ink">{column.title}</p>
                <ul className="space-y-3 text-sm text-q-gray-600">
                  {column.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="transition-colors hover:text-q-ink">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-black/5 pt-8 md:flex-row">
          <p className="text-xs text-q-gray-500">
            &copy; {new Date().getFullYear()}{" "}
            <a href="https://infinium-technology.com/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-q-ink">
              Infinium Consulting B.V.
            </a>{" "}
            All rights reserved.
          </p>
          <p className="text-xs text-q-gray-500">Amsterdam and Dubai</p>
        </div>
      </div>
    </footer>
  );
}
