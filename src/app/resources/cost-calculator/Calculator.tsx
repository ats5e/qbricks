"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { motion, animate, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { CTA } from "@/lib/story";

// The slider stops at 85. The figure is not published as a claim (David, 8 Dec 2026): the copy says "significantly less compute".
const MAX_SHARE_REMOVED = 85;

// A value kept in localStorage. Only used inside CalculatorBody, which renders
// in the browser after mount, so the saved value can be read as the initial state.
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) return JSON.parse(item) as T;
    } catch (error) {
      console.warn(error);
    }
    return initialValue;
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(error);
    }
  };
  return [storedValue, setValue] as const;
}

const subscribeNever = () => () => {};

// Animated Counter component
function Counter({ value, isMillion = false }: { value: number; isMillion?: boolean }) {
  const motionValue = useMotionValue(0);
  
  const formatted = useTransform(motionValue, (latest) => {
    if (isMillion && latest >= 1000000) {
      return `€${(latest / 1000000).toFixed(1)}m a year`;
    }
    return new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(latest);
  });

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 0.8,
      ease: "easeOut"
    });
    return controls.stop;
  }, [value, motionValue]);

  return <motion.span>{formatted}</motion.span>;
}

// Slider colours: the figure today (ink), the figure with QBricks (red), and a neutral rate or volume (grey).
const TONES = { today: "#0b0b0c", with: "#e8200f", neutral: "#52525b" } as const;
const THUMB = 20; // px, matches the h-5 w-5 thumb below

/**
 * One input of the instrument: a quiet label, the value set large beside it,
 * and a hairline track that fills to the thumb.
 */
function Slider({
  id,
  label,
  display,
  tone,
  min,
  max,
  step,
  value,
  onChange,
  className = "",
}: {
  id: string;
  label: ReactNode;
  display: ReactNode;
  tone: keyof typeof TONES;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  className?: string;
}) {
  const share = max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;
  // The thumb's centre travels from half a thumb in to half a thumb short of the end.
  const fill = `calc(${(share * 100).toFixed(3)}% + ${((0.5 - share) * THUMB).toFixed(2)}px)`;
  const style = {
    "--tone": TONES[tone],
    background: `linear-gradient(var(--tone), var(--tone)) left center / ${fill} 2px no-repeat, linear-gradient(rgba(0,0,0,0.14), rgba(0,0,0,0.14)) left center / 100% 2px no-repeat`,
  } as CSSProperties;

  return (
    <div className={`flex flex-col justify-between ${className}`}>
      <label htmlFor={id} className="mb-3 flex items-baseline justify-between gap-4 font-medium text-q-gray-700">
        <span>{label}</span>
        <span className="font-display text-2xl font-normal leading-none tracking-tight text-q-ink tabular-nums">{display}</span>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={style}
        className="h-5 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-[color:var(--tone)] [&::-moz-range-thumb]:bg-white [&::-moz-range-track]:bg-transparent [&::-webkit-slider-thumb]:box-border [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-[color:var(--tone)] [&::-webkit-slider-thumb]:bg-white"
      />
    </div>
  );
}

/** One cost line of inputs: a light numeral and its name on a hairline, the sliders beneath. */
function InputGroup({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <div className="border-t border-black/10 py-9 md:py-11">
      <h3 className="mb-8 flex items-baseline gap-4 font-display text-2xl font-medium leading-tight tracking-tight text-q-ink">
        <span className="shrink-0 text-[3.25rem] font-light leading-none text-q-brand-ember md:text-[4rem]">{number}</span> {title}
      </h3>
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">{children}</div>
    </div>
  );
}

const euro = (value: number) => `€${value.toLocaleString("en-GB")}`;

export default function Calculator() {
  // False on the server and during hydration, true in the browser afterwards.
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);

  // Render a skeleton until mounted to prevent a hydration mismatch
  if (!mounted) {
    return <div className="tile min-h-[800px]" />;
  }

  return <CalculatorBody />;
}

function CalculatorBody() {
  const [fteToday, setFteToday] = useLocalStorage("qb-fteToday", 30);
  const [fteWith, setFteWith] = useLocalStorage("qb-fteWith", 1);
  const [loadedCost, setLoadedCost] = useLocalStorage("qb-loadedCost", 220000);

  const [weeksToday, setWeeksToday] = useLocalStorage("qb-weeksToday", 40);
  const [weeksWith, setWeeksWith] = useLocalStorage("qb-weeksWith", 8);
  const [dayRate, setDayRate] = useLocalStorage("qb-dayRate", 1000);
  const [maintenanceAvoided, setMaintenanceAvoided] = useLocalStorage("qb-maintAvoided", 120000);

  const [runs, setRuns] = useLocalStorage("qb-runs", 900);
  const [costPerRun, setCostPerRun] = useLocalStorage("qb-costPerRun", 600);
  const [savedShareRemoved, setShareRemoved] = useLocalStorage("qb-shareRemoved", MAX_SHARE_REMOVED);
  // A value saved before the slider was capped is brought back inside the estimate.
  const shareRemoved = Math.min(savedShareRemoved, MAX_SHARE_REMOVED);

  const [runMaintainToday, setRunMaintainToday] = useLocalStorage("qb-runMaintainToday", 300000);
  const [runMaintainWith, setRunMaintainWith] = useLocalStorage("qb-runMaintainWith", 30000);

  const savingRemediation = Math.max(0, (fteToday - fteWith) * loadedCost);
  const savingPipelineOneOff = Math.max(0, (weeksToday - weeksWith) * 5 * dayRate);
  const savingPipelineAnnual = maintenanceAvoided;
  const savingCompute = Math.max(0, runs * costPerRun * (shareRemoved / 100));
  const savingOngoing = Math.max(0, runMaintainToday - runMaintainWith);

  const totalAnnualSaving = savingRemediation + savingPipelineAnnual + savingCompute + savingOngoing;

  const row = "grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 py-4";
  const rowLabel = "text-sm leading-snug text-q-gray-600";
  const rowFigure = "font-display text-2xl font-normal leading-none tracking-tight text-q-ink tabular-nums";

  return (
    <div>
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="h-section">Enter your own figures.</h2>
        <p className="mt-6 text-lg leading-relaxed text-q-gray-700">
          This is an indicative example model only. The figures it opens with are placeholders, not results. Replace them with your own baseline to estimate the saving, before the <QBricksText /> fee.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_26rem] xl:gap-20">
        {/* Left Col - Inputs */}
        <div>
          <div className="border-b border-black/10">
            <InputGroup number="01" title="Remediation">
              <Slider id="calc-1" label="FTE today" display={brand(fteToday)} tone="today" min={1} max={50} value={fteToday} onChange={setFteToday} />
              <Slider id="calc-2" label={<>FTE with <QBricksText /></>} display={brand(fteWith)} tone="with" min={0} max={10} value={fteWith} onChange={setFteWith} />
              <Slider id="calc-3" label="Loaded cost per FTE" display={euro(loadedCost)} tone="neutral" min={50000} max={300000} step={5000} value={loadedCost} onChange={setLoadedCost} className="sm:col-span-2" />
            </InputGroup>

            <InputGroup number="02" title="Pipeline build and engineering">
              <Slider id="calc-4" label="Person-weeks today" display={brand(weeksToday)} tone="today" min={4} max={100} value={weeksToday} onChange={setWeeksToday} />
              <Slider id="calc-5" label={<>Person-weeks with <QBricksText /></>} display={brand(weeksWith)} tone="with" min={1} max={20} value={weeksWith} onChange={setWeeksWith} />
              <Slider id="calc-6" label="Contractor day rate" display={euro(dayRate)} tone="neutral" min={300} max={2000} step={50} value={dayRate} onChange={setDayRate} />
              <Slider id="calc-7" label="Maintenance avoided, a year" display={euro(maintenanceAvoided)} tone="neutral" min={0} max={300000} step={10000} value={maintenanceAvoided} onChange={setMaintenanceAvoided} />
            </InputGroup>

            <InputGroup number="03" title="Build and processing compute">
              <Slider id="calc-8" label="Runs per year" display={brand(runs)} tone="neutral" min={10} max={2000} step={10} value={runs} onChange={setRuns} />
              <Slider id="calc-9" label="Cost per run" display={euro(costPerRun)} tone="neutral" min={100} max={5000} step={50} value={costPerRun} onChange={setCostPerRun} />
              <Slider id="calc-10" label="Share of compute removed (your assumption)" display={`${shareRemoved}%`} tone="with" min={0} max={MAX_SHARE_REMOVED} value={shareRemoved} onChange={setShareRemoved} className="sm:col-span-2" />
            </InputGroup>

            <InputGroup number="04" title="Ongoing compute and maintenance">
              <Slider id="calc-11" label="Run + maintain today" display={euro(runMaintainToday)} tone="today" min={10000} max={500000} step={5000} value={runMaintainToday} onChange={setRunMaintainToday} />
              <Slider id="calc-12" label={<>With <QBricksText /></>} display={euro(runMaintainWith)} tone="with" min={10000} max={250000} step={5000} value={runMaintainWith} onChange={setRunMaintainWith} />
            </InputGroup>
          </div>

          {/* Phones: the total stays in view while the figures above change. */}
          <p className="sticky bottom-3 mt-6 flex items-baseline justify-between gap-4 rounded-full border border-black/10 bg-white px-6 py-3.5 lg:hidden">
            <span className="text-sm font-semibold text-q-gray-600">Total annual saving</span>
            <span className="font-display text-xl font-medium tracking-tight text-q-brand-deep tabular-nums">
              <Counter value={totalAnnualSaving} isMillion={true} />
            </span>
          </p>
        </div>

        {/* Right col: the result first, then the action, then the breakdown */}
        <div>
          <div className="tile px-5 py-7 sm:px-8 sm:py-9 lg:sticky lg:top-28 lg:px-6 xl:px-7">
            <h3 className="font-display text-2xl font-medium tracking-tight text-q-ink">Savings summary</h3>

            <div className="mt-6 rounded-[1.25rem] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_24px_-12px_rgba(0,0,0,0.12)] sm:px-6 sm:py-7">
              <p className="font-semibold text-q-ink">Total annual saving</p>
              <p className="mt-4 font-display text-[clamp(2.5rem,10vw,4rem)] font-light leading-none tracking-[-0.04em] text-q-brand-ember tabular-nums lg:text-[2.75rem] xl:text-[3rem]">
                <Counter value={totalAnnualSaving} isMillion={true} />
              </p>
              <p className="mt-4 text-sm leading-relaxed text-q-gray-600">
                Example inputs, not results. Replace them with your own. Shown before the <QBricksText /> fee.
              </p>
            </div>

            <dl className="mt-5 divide-y divide-black/10 border-b border-black/10">
              <div className={row}>
                <dt className={rowLabel}>01 Remediation</dt>
                <dd className={rowFigure}><Counter value={savingRemediation} /></dd>
              </div>
              <div className={row}>
                <dt className={rowLabel}>02 Pipeline maintenance avoided, a year</dt>
                <dd className={rowFigure}><Counter value={savingPipelineAnnual} /></dd>
                <dd className="col-span-2 mt-2 text-sm leading-relaxed text-q-gray-600">
                  Plus a one-off build saving of <span className="font-semibold text-q-ink"><Counter value={savingPipelineOneOff} /></span>, not in the annual total.
                </dd>
              </div>
              <div className={row}>
                <dt className={rowLabel}>03 Processing compute</dt>
                <dd className={rowFigure}><Counter value={savingCompute} /></dd>
              </div>
              <div className={row}>
                <dt className={rowLabel}>04 Ongoing compute and maintenance</dt>
                <dd className={rowFigure}><Counter value={savingOngoing} /></dd>
              </div>
            </dl>

            <div className="mt-7">
              <p className="text-sm leading-relaxed text-q-gray-700">
                Give us one real data job. We will run it and show you the compute bill before and after.
              </p>
              <Link href={CTA.href} data-cta="Calculator: Request a demo" className="btn-primary group mt-4 w-full">
                {CTA.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="mt-4 text-center">
                <Link href="/eos#benchmarks" className="inline-flex items-center gap-2 text-sm font-semibold text-q-brand-deep underline-offset-4 hover:underline">
                  See the test results <ArrowRight className="h-4 w-4" />
                </Link>
              </p>
            </div>

            <div className="mt-7 flex items-start gap-3 border-t border-black/10 pt-6 text-sm leading-relaxed text-q-gray-600">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-q-gray-500" />
              <div className="space-y-2">
                <p>
                  <strong className="font-semibold text-q-ink">What this leaves out: the <QBricksText /> fee.</strong> Our fee is a gain share: a share of what you save. Savings shown are before that share.
                </p>
                <p>These numbers are indicative and illustrative only. What you would save depends on your own environment. Not commercial or financial advice.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
