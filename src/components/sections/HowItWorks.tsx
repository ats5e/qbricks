import { ArrowDown, ArrowRight } from "lucide-react";
import { QBricksText, brand } from "@/components/ui/QBricksText";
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

function Step({ index }: { index: number }) {
  const step = STEPS[index];
  return (
    <li className="flex gap-4 md:block">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-q-brand text-sm font-black text-white">{index + 1}</span>
      <div>
        <h3 className="text-xl font-black tracking-tight text-q-ink md:mt-4">{step.name}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-q-gray-600">{brand(step.text)}</p>
      </div>
    </li>
  );
}

/**
 * The one "how it works" picture: systems of record in, three steps inside
 * QBricks, data delivered where teams already work. Plain markup, no animation.
 * Used on the homepage and /product so the four step names mean the same thing everywhere.
 */
export function HowItWorks() {
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,0.7fr)_1.5rem_minmax(0,3fr)_1.5rem_minmax(0,1.05fr)] xl:items-stretch">
      {/* In */}
      <div className="flex flex-col justify-center rounded-3xl border border-black/10 bg-white p-6">
        <p className="text-sm font-semibold text-q-gray-500">In</p>
        <p className="mt-2 text-lg font-black leading-snug tracking-tight text-q-ink">Your systems of record</p>
        <p className="mt-2 text-sm leading-relaxed text-q-gray-600">Core banking, payments, cards, CRM.</p>
      </div>

      <Arrow />

      {/* Inside QBricks */}
      <div className="overflow-hidden rounded-3xl border border-q-brand/40 bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-black/[0.08] px-6 py-3.5 lg:px-8">
          <p className="text-lg">
            <QBricksText />
          </p>
          <p className="text-right text-sm font-semibold text-q-gray-600">Runs on EOS, the engine inside</p>
        </div>
        <ol className="grid gap-7 p-6 md:grid-cols-3 md:gap-8 lg:p-8">
          <Step index={0} />
          <Step index={1} />
          <Step index={2} />
        </ol>
      </div>

      <Arrow />

      {/* Out */}
      <div className="grid gap-x-10 rounded-3xl border border-black/10 bg-white p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center xl:block">
        <ol start={4}>
          <li className="flex gap-4 md:block">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-q-brand text-sm font-black text-white">4</span>
            <div>
              <h3 className="text-xl font-black tracking-tight text-q-ink md:mt-4">{STEPS[3].name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-q-gray-600">{STEPS[3].text}</p>
            </div>
          </li>
        </ol>
        <ul className="mt-4 space-y-1.5 border-t border-black/[0.08] pt-4 text-sm font-semibold text-q-ink md:mt-0 md:border-l md:border-t-0 md:pl-10 md:pt-0 xl:mt-4 xl:border-l-0 xl:border-t xl:pl-0 xl:pt-4">
          {destinations.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
