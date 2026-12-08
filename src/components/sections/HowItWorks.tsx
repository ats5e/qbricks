import { ArrowDown, ArrowRight } from "lucide-react";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { STEPS } from "@/lib/story";

function Connector({ delay = 0 }: { delay?: number }) {
  return (
    <div className="flex items-center justify-center text-q-gray-400" aria-hidden="true">
      <ArrowDown className="h-4 w-4 md:hidden" />
      <span className="relative hidden h-px flex-1 bg-black/20 md:block">
        <span
          className="flow-dot absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-q-brand"
          style={{ animationDelay: `${delay}s` }}
        />
      </span>
      <ArrowRight className="-ml-1 hidden h-4 w-4 shrink-0 md:block" />
    </div>
  );
}

const node = "rounded-[1.25rem] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_24px_-12px_rgba(0,0,0,0.12)] lg:px-6 lg:py-5";

/**
 * The one "how it works" picture, on a single tile. A route across the top (core systems in,
 * QBricks in the middle, your teams out) with a dot travelling along it, and the four steps
 * beneath as numbered columns on hairlines.
 * Used on the homepage and /product so the four step names mean the same thing everywhere.
 */
export function HowItWorks() {
  return (
    <div className="tile px-5 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-12">
      {/* The route */}
      <Reveal>
        <div className="grid gap-y-3 md:grid-cols-[minmax(0,1fr)_minmax(1.5rem,0.4fr)_minmax(0,1.2fr)_minmax(1.5rem,0.4fr)_minmax(0,1fr)] md:items-center md:gap-x-4">
          <div className={node}>
            <p className="text-sm text-q-gray-500">In</p>
            <p className="mt-1 font-display text-xl font-medium leading-snug tracking-tight text-q-ink">Your core systems</p>
            <p className="mt-1 text-sm leading-relaxed text-q-gray-600">Core banking, payments, cards, CRM.</p>
          </div>

          <Connector />

          <div className={`${node} ring-1 ring-q-brand/40 md:text-center`}>
            <p className="text-[1.75rem] leading-none">
              <QBricksText />
            </p>
            <p className="mt-2 text-sm leading-snug text-q-gray-600">Pipeline work runs on EOS, our engine, with significantly less compute</p>
          </div>

          <Connector delay={1.3} />

          <div className={node}>
            <p className="text-sm text-q-gray-500">Out</p>
            <p className="mt-1 font-display text-xl font-medium leading-snug tracking-tight text-q-ink">Where your teams work</p>
            <p className="mt-1 text-sm leading-relaxed text-q-gray-600">Your data platform, data scientists, models and agents.</p>
          </div>
        </div>
      </Reveal>

      {/* The four steps */}
      <ol className="mt-8 grid border-t border-black/10 md:grid-cols-2 lg:mt-12 xl:grid-cols-4">
        {STEPS.map((step, index) => (
          <li
            key={step.name}
            className="border-b border-black/10 last:border-b-0 md:odd:border-r md:odd:pr-10 md:even:pl-10 md:[&:nth-last-child(2)]:border-b-0 xl:border-b-0 xl:border-r xl:!px-8 xl:first:!pl-0 xl:last:border-r-0 xl:last:!pr-0"
          >
            <Reveal delay={index * 0.08} className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-4 py-7 md:block md:py-9 xl:pb-0">
              <p className="font-display text-[3.25rem] font-light leading-none tracking-tight text-q-brand-ember md:text-[4rem]" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <h3 className="font-display text-2xl font-medium tracking-tight text-q-ink md:mt-6">{step.name}</h3>
                <p className="mt-2 leading-relaxed text-q-gray-700">{brand(step.text)}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
