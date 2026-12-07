import { ArrowDown, ArrowRight } from "lucide-react";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { Reveal } from "@/components/ui/Reveal";
import { STEPS } from "@/lib/story";

const destinations = ["Your data platform", "Your data scientists", "Your models and agents"];

function Arrow() {
  return (
    <div className="flex items-center justify-center text-q-gray-400" aria-hidden="true">
      <ArrowDown className="h-5 w-5 xl:hidden" />
      <ArrowRight className="hidden h-5 w-5 xl:block" />
    </div>
  );
}

function StepBody({ index }: { index: number }) {
  const step = STEPS[index];
  return (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-q-brand text-sm font-black text-white">{index + 1}</span>
      <div>
        <h3 className="text-xl font-black leading-9 tracking-tight text-q-ink md:mt-3">{step.name}</h3>
        <p className="mt-1 text-[15px] leading-relaxed text-q-gray-600">{brand(step.text)}</p>
      </div>
    </>
  );
}

/**
 * The one "how it works" picture: core systems in, three steps inside QBricks,
 * data delivered where teams already work. The parts arrive in order, once.
 * Below xl the in and out boxes are slim rows above and below the three steps;
 * from xl the picture reads left to right with every box aligned to the top.
 * Used on the homepage and /product so the four step names mean the same thing everywhere.
 */
export function HowItWorks() {
  return (
    <div className="grid gap-3 xl:grid-cols-[minmax(0,0.85fr)_1.5rem_minmax(0,2.9fr)_1.5rem_minmax(0,1.05fr)] xl:items-stretch xl:gap-4">
      {/* In */}
      <Reveal className="flex">
        <div className="flex w-full flex-col gap-x-8 gap-y-1 rounded-3xl border border-black/10 bg-white px-6 py-5 sm:flex-row sm:items-baseline xl:flex-col xl:items-start xl:justify-center xl:p-6">
          <p className="text-sm font-semibold text-q-gray-500 sm:w-9 sm:shrink-0 xl:w-auto">In</p>
          <p className="text-lg font-black leading-snug tracking-tight text-q-ink xl:mt-2">Your core systems</p>
          <p className="text-sm leading-relaxed text-q-gray-600 xl:mt-2">Core banking, payments, cards, CRM.</p>
        </div>
      </Reveal>

      <Arrow />

      {/* Inside QBricks */}
      <div className="overflow-hidden rounded-3xl border border-q-brand/40 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-black/[0.08] px-6 py-3.5 xl:px-7">
          <p className="text-lg">
            <QBricksText />
          </p>
          <p className="text-sm font-semibold text-q-gray-600">Pipeline work runs on EOS, our engine, on one machine</p>
        </div>
        <ol className="grid gap-6 p-6 md:grid-cols-3 md:gap-7 xl:p-7">
          {[0, 1, 2].map((index) => (
            <li key={STEPS[index].name}>
              <Reveal delay={0.08 + index * 0.08} className="flex gap-4 md:block">
                <StepBody index={index} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Arrow />

      {/* Out */}
      <Reveal delay={0.32} className="flex">
        <div className="grid w-full gap-x-10 gap-y-4 rounded-3xl border border-black/10 bg-white p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center xl:flex xl:flex-col xl:justify-center">
          <ol start={4}>
            <li className="flex gap-4 md:block">
              <StepBody index={3} />
            </li>
          </ol>
          <ul className="space-y-1.5 border-t border-black/[0.08] pt-4 text-sm font-semibold text-q-ink md:border-l md:border-t-0 md:py-1 md:pl-10 xl:mt-4 xl:border-l-0 xl:border-t xl:py-0 xl:pl-0 xl:pt-4">
            {destinations.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
