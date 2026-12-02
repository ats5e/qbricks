import { ArrowDown, ArrowRight } from "lucide-react";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { STEPS } from "@/lib/story";

const destinations = ["Your data platform", "Your data scientists", "Your models and agents"];

function Arrow() {
  return (
    <div className="flex items-center justify-center text-q-gray-400" aria-hidden="true">
      <ArrowDown className="h-5 w-5 lg:hidden" />
      <ArrowRight className="hidden h-5 w-5 lg:block" />
    </div>
  );
}

function Step({ index }: { index: number }) {
  const step = STEPS[index];
  return (
    <li className="flex gap-4 lg:block">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-q-brand text-sm font-black text-white">{index + 1}</span>
      <div>
        <h3 className="text-xl font-black tracking-tight text-q-ink lg:mt-4">{step.name}</h3>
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
    <div className="grid gap-4 lg:grid-cols-[minmax(0,0.62fr)_1.5rem_minmax(0,3fr)_1.5rem_minmax(0,1fr)] lg:items-stretch">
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
        <ol className="grid gap-7 p-6 lg:grid-cols-3 lg:gap-8 lg:p-8">
          <Step index={0} />
          <Step index={1} />
          <Step index={2} />
        </ol>
      </div>

      <Arrow />

      {/* Out */}
      <div className="rounded-3xl border border-black/10 bg-white p-6">
        <ol start={4}>
          <li>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-q-brand text-sm font-black text-white">4</span>
            <h3 className="mt-4 text-xl font-black tracking-tight text-q-ink">{STEPS[3].name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-q-gray-600">{STEPS[3].text}</p>
          </li>
        </ol>
        <ul className="mt-4 space-y-1.5 border-t border-black/[0.08] pt-4 text-sm font-semibold text-q-ink">
          {destinations.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
