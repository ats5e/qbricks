import { ArrowDown, ArrowRight } from "lucide-react";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { STEPS } from "@/lib/story";

function Connector() {
  return (
    <div className="flex items-center justify-center text-q-gray-400" aria-hidden="true">
      <ArrowDown className="h-4 w-4 md:hidden" />
      <span className="hidden h-px flex-1 bg-black/15 md:block" />
      <ArrowRight className="-ml-1 hidden h-4 w-4 shrink-0 md:block" />
    </div>
  );
}

/**
 * The one "how it works" picture. A route across the top (core systems in,
 * QBricks in the middle, your teams out) and the four steps beneath it as
 * numbered columns on hairlines: no boxes inside boxes.
 * Used on the homepage and /product so the four step names mean the same thing everywhere.
 */
export function HowItWorks() {
  return (
    <div>
      {/* The route */}
      <Reveal>
        <div className="grid gap-y-4 md:grid-cols-[auto_minmax(1.5rem,1fr)_auto_minmax(1.5rem,1fr)_auto] md:items-center md:gap-x-5">
          <div>
            <p className="text-sm text-q-gray-500">In</p>
            <p className="mt-1 font-display text-xl font-medium leading-snug tracking-tight text-q-ink">Your core systems</p>
            <p className="mt-1 text-sm leading-relaxed text-q-gray-600">Core banking, payments, cards, CRM.</p>
          </div>

          <Connector />

          <div className="rounded-[1.75rem] border border-q-brand/35 bg-white px-6 py-4 md:max-w-[17rem] md:text-center lg:max-w-none">
            <p className="text-2xl leading-none">
              <QBricksText />
            </p>
            <p className="mt-2 text-sm leading-snug text-q-gray-600">Pipeline work runs on EOS, our engine, on one machine</p>
          </div>

          <Connector />

          <div className="md:max-w-[15rem] md:text-right lg:max-w-none">
            <p className="text-sm text-q-gray-500">Out</p>
            <p className="mt-1 font-display text-xl font-medium leading-snug tracking-tight text-q-ink">Where your teams work</p>
            <p className="mt-1 text-sm leading-relaxed text-q-gray-600">Your data platform, data scientists, models and agents.</p>
          </div>
        </div>
      </Reveal>

      {/* The four steps */}
      <ol className="mt-10 grid border-t border-black/10 md:grid-cols-2 lg:mt-14 xl:grid-cols-4">
        {STEPS.map((step, index) => (
          <li
            key={step.name}
            className="border-b border-black/10 md:odd:border-r md:odd:pr-10 md:even:pl-10 xl:border-b-0 xl:border-r xl:!px-8 xl:first:!pl-0 xl:last:border-r-0 xl:last:!pr-0"
          >
            <Reveal delay={index * 0.08} className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-4 py-7 md:block md:py-9 xl:pb-2">
              <p className="font-display text-[3.25rem] font-light leading-none tracking-tight text-q-brand-ember md:text-[4rem]" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <h3 className="font-display text-2xl font-medium tracking-tight text-q-ink md:mt-6">{step.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-q-gray-600">{brand(step.text)}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
