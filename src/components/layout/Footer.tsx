import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { InfiniumLockup } from "@/components/ui/InfiniumLockup";
import { brand } from "@/components/ui/QBricksText";

// Five columns (site v2, December 2026).
const columns = [
  {
    title: "Product",
    links: [
      ["Product", "/product"],
      ["EOS", "/eos"],
      ["Bring your own cloud", "/product/bring-your-own-cloud"],
      ["Compute savings", "/product/compute-savings"],
      ["Streaming data", "/product/streaming-data"],
      ["Integrations", "/integrations"],
      ["Sustainability", "/sustainability"],
    ],
  },
  {
    title: "Agents and ML",
    links: [
      ["Agents", "/product/agents"],
      ["Agentic Crew", "/product/agents/agentic-crew"],
      ["ML Models", "/product/ml-models"],
      ["Bring your own model", "/product/bring-your-own-model"],
    ],
  },
  {
    title: "Use Cases",
    links: [["Use Cases", "/solutions"]],
  },
  {
    title: "Resources",
    links: [
      ["All resources", "/resources"],
      ["White papers", "/resources#white-papers"],
      ["Insights", "/resources#insights"],
      ["Cost calculator", "/resources/cost-calculator"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Why QBricks", "/why-qbricks"],
      ["CLEAR", "/why-qbricks/clear"],
      ["About", "/about"],
      ["Contact", "/contact"],
      ["Privacy", "/privacy"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white pb-10 pt-20 lg:pt-28">
      <div className="container-x">
        <div className="mb-16 grid grid-cols-1 gap-14 lg:mb-24 lg:grid-cols-[1fr_2fr] lg:gap-12 xl:grid-cols-[0.8fr_3fr]">
          <div>
            <Link href="/" className="mb-6 inline-flex" aria-label="QBricks home">
              <Logo height={34} />
            </Link>
            <p className="max-w-sm leading-relaxed text-q-gray-600">
              AI-enabled data management for your organisation. Built for governed, secure, auditable enterprise data.
            </p>
            <a
              href="https://infinium-technology.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="A product of Infinium. Engineering with context. Opens in a new tab."
              className="mt-10 flex w-fit flex-col items-start gap-2.5 transition-opacity hover:opacity-80"
            >
              <span className="text-sm text-q-gray-600">A product of</span>
              <InfiniumLockup className="text-[24px]" />
              <span className="text-sm text-q-gray-600">Engineering with context.</span>
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 sm:gap-x-8 xl:grid-cols-5">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="mb-5 border-b border-black/10 pb-4 text-sm font-normal text-q-gray-600">{column.title}</h2>
                <ul className="space-y-3 text-[0.95rem] text-q-ink">
                  {column.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="transition-colors hover:text-q-brand-deep">
                        {brand(label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-black/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-q-gray-600">
            &copy; {new Date().getFullYear()}{" "}
            <a href="https://infinium-technology.com/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-q-ink">
              Infinium Consulting B.V.
            </a>{" "}
            All rights reserved.
          </p>
          <p className="text-sm text-q-gray-600">qbricks.ai</p>
        </div>
      </div>
    </footer>
  );
}
