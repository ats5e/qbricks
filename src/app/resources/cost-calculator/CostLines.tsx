"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { QBricksText, brand } from "@/components/ui/QBricksText";
import { inlineLink } from "@/components/ui/rich";

const costLines: {
  id: string;
  title: string;
  todayText: string;
  todayDriver: string;
  withText: ReactNode;
  savingText: string;
}[] = [
  {
    id: "01",
    title: "Optimise & re-allocate the data remediation team",
    todayText: "A standing team you pay every month. Analysts and data stewards triage, reconcile and fix quality exceptions by hand. Backlogs grow faster than they clear.",
    todayDriver: "[N] FTE at €[loaded cost / FTE]",
    withText: "The engine works the backlog. Metadata-driven rules detect and resolve exceptions continuously and automatically. Quality is enforced at source, not after. Headcount falls from [N] to [n] FTE.",
    savingText: "remediation payroll removed"
  },
  {
    id: "02",
    title: "Pipeline build & engineering",
    todayText: "Bespoke pipelines, re-built. Data engineers hand-build remediation and reconciliation pipelines per source and rule. Long build cycles at high day rates.",
    todayDriver: "[X] person-weeks at €[day rate]",
    withText: "Metadata rules, applied in place. Quality logic is expressed once as metadata and applied via SQL push-down. No movement or remediation pipelines to design, build or test. Build drops to [Y] weeks.",
    savingText: "engineering build avoided (one-off + ongoing)"
  },
  {
    id: "03",
    title: "Build & processing compute",
    todayText: "Clusters scanning twice over. Quality jobs spin up dedicated clusters and re-scan full data sets on every run. Data is copied out, egress and duplicate storage on top.",
    todayDriver: "€[per run] × [N runs]",
    // First mention of local compute on the page: linked (site rule), words unchanged.
    withText: (
      <>
        <Link href="/product/bring-your-own-cloud" className={inlineLink}>Local compute</Link>, desktop or in a containerised app. A lightweight Rust engine. Upload data products to Databricks, Snowflake, OneLake, or your own on-premise data warehouse. Significantly reduce the cost of compute.
      </>
    ),
    savingText: "processing compute & egress removed"
  },
  {
    id: "04",
    title: "Ongoing compute & maintenance",
    todayText: "Opex that only grows. Pipelines, clusters and rules need constant upkeep: re-runs, uptime, version maintenance. Every rule change is an engineering ticket.",
    todayDriver: "€[run + maintain / year]",
    withText: "Light to run, business-owned. Runs on existing infrastructure, server-side. Rules maintained by the business, not re-engineered each time. Incremental compute is minimal. Escape the compute trap and accelerate your organisation's AI use cases.",
    savingText: "run & maintain cost minimised"
  }
];

const label = "font-display text-lg font-medium tracking-tight text-q-ink";
const note = "mt-5 border-t border-black/10 pt-4 text-sm leading-relaxed text-q-gray-600";

export default function CostLines() {
  const [expandedId, setExpandedId] = useState<string | null>("01");

  return (
    <div className="divide-y divide-black/10 border-y border-black/10">
      {costLines.map((line) => {
        const open = expandedId === line.id;
        const panelId = `cost-line-${line.id}`;
        return (
          <div key={line.id}>
            <h3>
              <button
                type="button"
                onClick={() => setExpandedId(open ? null : line.id)}
                aria-expanded={open}
                aria-controls={panelId}
                className="group grid w-full cursor-pointer grid-cols-[3.25rem_minmax(0,1fr)_auto] items-center gap-x-4 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-q-brand-ember sm:grid-cols-[5.5rem_minmax(0,1fr)_auto] sm:gap-x-6 md:py-8"
              >
                <span className="font-display text-[2.5rem] font-light leading-none tracking-tight text-q-brand-ember sm:text-[4rem]" aria-hidden="true">
                  {brand(line.id)}
                </span>
                <span className="font-display text-xl font-medium leading-snug tracking-tight text-q-ink sm:text-2xl md:text-[1.75rem]">{brand(line.title)}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-q-brand-deep transition-colors duration-300 group-hover:border-black/25" aria-hidden="true">
                  <Plus className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pb-9 sm:pl-[7rem] md:pb-12">
                    {/* Today and with QBricks side by side, divided by one hairline. */}
                    <div className="grid gap-y-8 md:grid-cols-2">
                      <div className="md:border-r md:border-black/10 md:pr-10 lg:pr-14">
                        <h4 className={label}>
                          Today, without <QBricksText />
                        </h4>
                        <p className="mt-3 text-base leading-relaxed text-q-gray-700">{brand(line.todayText)}</p>
                        <p className={note}>
                          Cost driver: <span className="ml-2 font-semibold text-q-ink">{brand(line.todayDriver)}</span>
                        </p>
                      </div>
                      <div className="border-t border-black/10 pt-8 md:border-t-0 md:pl-10 md:pt-0 lg:pl-14">
                        <h4 className={label}>
                          With <QBricksText />
                        </h4>
                        <p className="mt-3 text-base leading-relaxed text-q-gray-700">{brand(line.withText)}</p>
                      </div>
                    </div>

                    {/* Annual saving */}
                    <div className="tile mt-8 flex flex-col justify-between gap-2 px-6 py-5 md:flex-row md:items-center">
                      <span className="text-sm font-semibold text-q-gray-700">Annual saving</span>
                      <span className="font-display text-lg font-medium tracking-tight text-q-brand-deep">{brand(line.savingText)}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
