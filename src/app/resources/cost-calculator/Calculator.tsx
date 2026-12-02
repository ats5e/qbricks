"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, animate, useMotionValue, useTransform } from "framer-motion";
import { Calculator as CalculatorIcon, Info } from "lucide-react";
import { QBricksText, brand } from "@/components/ui/QBricksText";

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
      return `€ ${(latest / 1000000).toFixed(1)} m / year`;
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

export default function Calculator() {
  // False on the server and during hydration, true in the browser afterwards.
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);

  // Render a skeleton until mounted to prevent a hydration mismatch
  if (!mounted) {
    return <div className="min-h-[800px] animate-pulse rounded-3xl bg-black/[0.02]" />;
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
  const [shareRemoved, setShareRemoved] = useLocalStorage("qb-shareRemoved", 85);

  const [runMaintainToday, setRunMaintainToday] = useLocalStorage("qb-runMaintainToday", 300000);
  const [runMaintainWith, setRunMaintainWith] = useLocalStorage("qb-runMaintainWith", 30000);

  const savingRemediation = Math.max(0, (fteToday - fteWith) * loadedCost);
  const savingPipelineOneOff = Math.max(0, (weeksToday - weeksWith) * 5 * dayRate);
  const savingPipelineAnnual = maintenanceAvoided;
  const savingCompute = Math.max(0, runs * costPerRun * (shareRemoved / 100));
  const savingOngoing = Math.max(0, runMaintainToday - runMaintainWith);

  const totalAnnualSaving = savingRemediation + savingPipelineAnnual + savingCompute + savingOngoing;

  return (
    <div>
      <div className="mb-12 max-w-3xl">
        <h2 className="h-sub">Enter your own figures</h2>
        <p className="mt-4 text-lg text-q-gray-600">
          This is an indicative example model only. The figures it opens with are placeholders, not results. Replace them with your own baseline to estimate the gross saving.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
        {/* Left Col - Inputs */}
        <div className="space-y-12">
          
          {/* 01 */}
          <div className="rounded-2xl border border-black/5 bg-black/[0.02] p-6 md:p-8">
            <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-q-ink">
              <span className="text-sm text-q-gray-500 font-medium">01</span> Remediation
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col justify-between">
                <label htmlFor="calc-1" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  FTE today <span>{brand(fteToday)}</span>
                </label>
                <input id="calc-1" type="range" min="1" max="50" value={fteToday} onChange={e => setFteToday(Number(e.target.value))} className="w-full accent-q-ink" />
              </div>
              <div className="flex flex-col justify-between">
                <label htmlFor="calc-2" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  <span>FTE with <QBricksText /></span> <span>{brand(fteWith)}</span>
                </label>
                <input id="calc-2" type="range" min="0" max="10" value={fteWith} onChange={e => setFteWith(Number(e.target.value))} className="w-full accent-q-brand" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="calc-3" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  Loaded cost per FTE <span>€{loadedCost.toLocaleString()}</span>
                </label>
                <input id="calc-3" type="range" min="50000" max="300000" step="5000" value={loadedCost} onChange={e => setLoadedCost(Number(e.target.value))} className="w-full accent-q-gray-600" />
              </div>
            </div>
          </div>

          {/* 02 */}
          <div className="rounded-2xl border border-black/5 bg-black/[0.02] p-6 md:p-8">
            <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-q-ink">
              <span className="text-sm text-q-gray-500 font-medium">02</span> Pipeline build and engineering
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col justify-between">
                <label htmlFor="calc-4" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  Person-weeks today <span>{brand(weeksToday)}</span>
                </label>
                <input id="calc-4" type="range" min="4" max="100" value={weeksToday} onChange={e => setWeeksToday(Number(e.target.value))} className="w-full accent-q-ink" />
              </div>
              <div className="flex flex-col justify-between">
                <label htmlFor="calc-5" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  <span>Person-weeks with <QBricksText /></span> <span>{brand(weeksWith)}</span>
                </label>
                <input id="calc-5" type="range" min="1" max="20" value={weeksWith} onChange={e => setWeeksWith(Number(e.target.value))} className="w-full accent-q-brand" />
              </div>
              <div className="flex flex-col justify-between">
                <label htmlFor="calc-6" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  Contractor day rate <span>€{dayRate}</span>
                </label>
                <input id="calc-6" type="range" min="300" max="2000" step="50" value={dayRate} onChange={e => setDayRate(Number(e.target.value))} className="w-full accent-q-gray-600" />
              </div>
              <div className="flex flex-col justify-between">
                <label htmlFor="calc-7" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  Annual maintenance avoided <span>€{maintenanceAvoided.toLocaleString()}</span>
                </label>
                <input id="calc-7" type="range" min="0" max="300000" step="10000" value={maintenanceAvoided} onChange={e => setMaintenanceAvoided(Number(e.target.value))} className="w-full accent-q-gray-600" />
              </div>
            </div>
          </div>

          {/* 03 */}
          <div className="rounded-2xl border border-black/5 bg-black/[0.02] p-6 md:p-8">
            <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-q-ink">
              <span className="text-sm text-q-gray-500 font-medium">03</span> Build and processing compute
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col justify-between">
                <label htmlFor="calc-8" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  Runs per year <span>{brand(runs)}</span>
                </label>
                <input id="calc-8" type="range" min="10" max="2000" step="10" value={runs} onChange={e => setRuns(Number(e.target.value))} className="w-full accent-q-gray-600" />
              </div>
              <div className="flex flex-col justify-between">
                <label htmlFor="calc-9" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  Cost per run <span>€{costPerRun}</span>
                </label>
                <input id="calc-9" type="range" min="100" max="5000" step="50" value={costPerRun} onChange={e => setCostPerRun(Number(e.target.value))} className="w-full accent-q-gray-600" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="calc-10" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  <span>Share of compute removed (our estimate: up to 85% per job moved to EOS)</span> <span>{shareRemoved}%</span>
                </label>
                <input id="calc-10" type="range" min="0" max="100" value={shareRemoved} onChange={e => setShareRemoved(Number(e.target.value))} className="w-full accent-q-brand" />
              </div>
            </div>
          </div>

          {/* 04 */}
          <div className="rounded-2xl border border-black/5 bg-black/[0.02] p-6 md:p-8">
            <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-q-ink">
              <span className="text-sm text-q-gray-500 font-medium">04</span> Ongoing compute and maintenance
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col justify-between">
                <label htmlFor="calc-11" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  Run + maintain today <span>€{runMaintainToday.toLocaleString()}</span>
                </label>
                <input id="calc-11" type="range" min="10000" max="500000" step="5000" value={runMaintainToday} onChange={e => setRunMaintainToday(Number(e.target.value))} className="w-full accent-q-ink" />
              </div>
              <div className="flex flex-col justify-between">
                <label htmlFor="calc-12" className="mb-2 flex justify-between gap-4 text-sm font-bold text-q-gray-600">
                  <span>With <QBricksText /></span> <span>€{runMaintainWith.toLocaleString()}</span>
                </label>
                <input id="calc-12" type="range" min="10000" max="250000" step="5000" value={runMaintainWith} onChange={e => setRunMaintainWith(Number(e.target.value))} className="w-full accent-q-brand" />
              </div>
            </div>
          </div>
          
        </div>

        {/* Right Col - Summary Sticky */}
        <div>
          <div className="sticky top-24 rounded-[2rem] border border-black/10 bg-q-gray-100 p-8 shadow-2xl">
            <div className="mb-8 flex items-center gap-3 text-q-brand-ember">
              <CalculatorIcon className="h-6 w-6" />
              <h3 className="text-xl font-bold text-q-ink">Savings summary</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <p className="mb-1 text-sm text-q-gray-600">01 Remediation</p>
                <p className="text-2xl font-bold text-q-brand-deep"><Counter value={savingRemediation} /></p>
              </div>
              
              <div className="border-t border-black/10 pt-4">
                <p className="mb-1 text-sm text-q-gray-600">02 Pipeline maintenance avoided, per year</p>
                <p className="text-2xl font-bold text-q-brand-deep"><Counter value={savingPipelineAnnual} /></p>
                
                <div className="mt-3 rounded-xl bg-black/5 p-3 text-sm">
                  <p className="text-q-gray-600">Plus one-off build saving:</p>
                  <p className="font-bold text-q-ink"><Counter value={savingPipelineOneOff} /></p>
                </div>
              </div>
              
              <div className="border-t border-black/10 pt-4">
                <p className="mb-1 text-sm text-q-gray-600">03 Processing compute</p>
                <p className="text-2xl font-bold text-q-brand-deep"><Counter value={savingCompute} /></p>
              </div>
              
              <div className="border-t border-black/10 pt-4">
                <p className="mb-1 text-sm text-q-gray-600">04 Ongoing compute and maintenance</p>
                <p className="text-2xl font-bold text-q-brand-deep"><Counter value={savingOngoing} /></p>
              </div>
              
              <p className="mt-8 text-sm font-bold leading-relaxed text-q-gray-700">
                Example inputs, not results. Replace them with your own.
              </p>

              <div className="rounded-2xl border border-q-brand/30 bg-white p-6 pt-5 mt-3">
                <p className="text-sm font-bold text-q-brand-dark mb-1">Total annual saving</p>
                <p className="text-4xl font-black text-q-brand-deep">
                  <Counter value={totalAnnualSaving} isMillion={true} />
                </p>
              </div>
              
              <div className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-q-gray-600">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-q-gray-600" />
                <div className="space-y-2">
                  <p>
                    <strong className="text-q-ink">What this leaves out: the <QBricksText /> fee.</strong> Savings shown are gross. Gains are subject to a gain share model.
                  </p>
                  <p>These numbers are indicative and illustrative only. Actual results may vary depending on a client&apos;s individual environment. Not commercial or financial advice.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
