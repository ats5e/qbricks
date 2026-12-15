"use client";

import { brand } from "@/components/ui/QBricksText";
import { motion } from "framer-motion";
import { Activity, Building2, Database, FileCheck2, ShieldCheck, Sparkles, UserCheck, Users, Waves } from "lucide-react";
import { ColumnLabel, DiagramHeader, DiagramSection, FlowCanvas, FlowCard, QBricksText, fadeIn, type FlowConnector } from "@/components/diagrams/flow";

/*
 * "Two routes in" — the dual-flow diagram from the site review pack.
 * Option 01: system of record streams directly into QBricks.
 * Option 02: data lands in a governed database first, then QBricks
 * processes and governs it.
 */

const systems = [
  { id: "df-sor-0", icon: Building2, title: "ERP", kicker: "SAP · Oracle" },
  { id: "df-sor-1", icon: Users, title: "CRM", kicker: "Salesforce · Dynamics" },
  { id: "df-sor-2", icon: Database, title: "Operational DB", kicker: "Postgres · SQL Server" },
  { id: "df-sor-3", icon: Activity, title: "Event Streams", kicker: "Kafka · CDC" },
];

const processes = [
  { icon: Waves, title: "Ingest", text: "Incremental change, streamed continuously" },
  { icon: FileCheck2, title: "Data Contract", text: "Every record matched to the ODCS" },
  { icon: ShieldCheck, title: "Governance", text: "Compared in Unity Catalog, auditable" },
  { icon: UserCheck, title: "Human in the loop", text: "Approve before & after, always", highlight: true },
  { icon: Sparkles, title: "Agentic metadata", text: "Learns & improves, isolated from the lake" },
];

const connectors: FlowConnector[] = [
  // Option 01 — direct streaming: straight into the side of the QBricks
  // box at the source's own height, passing above the governed database.
  { from: "df-sor-0", to: "df-hub", packets: 2, duration: 3, toY: "source" },
  { from: "df-sor-1", to: "df-hub", packets: 2, duration: 3.4, toY: "source" },
  // Option 02 — land first, then process & govern
  { from: "df-sor-2", to: "df-govdb", packets: 2, duration: 2.8 },
  { from: "df-sor-3", to: "df-govdb", packets: 2, duration: 3.2 },
  { from: "df-govdb", to: "df-hub", packets: 2, duration: 2.6 },
];

export function DualFlowDiagram() {
  return (
    <DiagramSection id="two-routes">
        <DiagramHeader
          eyebrow="Two routes in"
          title="From system of record to QBricks, direct, or landed first."
          intro="Stream straight from your systems of record into QBricks, or land data in a governed database first, either way, every record is processed and governed the same way."
        />

        <div className="-mx-6 mt-14 overflow-x-auto px-6 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:flex lg:justify-center lg:px-0">
          <FlowCanvas width={1120} connectors={connectors}>
            <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
              {/* Systems of record */}
              <div className="w-[220px] flex-none self-center">
                <ColumnLabel>Systems of record</ColumnLabel>
                <div className="space-y-3">
                  {systems.map((system, index) => (
                    <FlowCard key={system.id} flowId={system.id} icon={system.icon} title={system.title} kicker={system.kicker} delay={index * 0.07} />
                  ))}
                </div>
              </div>

              {/* Two routes */}
              <div className="w-[300px] flex-none self-center lg:self-start lg:pt-[150px]">
                <motion.div
                  {...fadeIn}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="mb-8 text-center"
                >
                  <p className="text-sm font-semibold text-q-brand-deep">Option 01 · Direct streaming</p>
                  <p className="mt-1.5 text-xs text-q-gray-500">system of record → <QBricksText />, nothing in between</p>
                </motion.div>

                <motion.div
                  {...fadeIn}
                  transition={{ duration: 0.6, delay: 0.25 }}
                >
                  <p className="mb-3 text-center text-sm font-semibold text-q-brand-deep">Option 02 · Lands in</p>
                  <div
                    data-flow-id="df-govdb"
                    className="rounded-3xl bg-q-panel p-6 text-center"
                  >
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-q-brand text-white">
                      <Database className="h-7 w-7" />
                    </span>
                    <p className="mt-4 font-display text-xl font-medium leading-tight tracking-tight text-q-ink">Governed database</p>
                    <p className="mt-1.5 text-sm text-q-gray-600">Structured & unstructured data, unified</p>
                  </div>
                  <p className="mt-3 text-center text-xs text-q-gray-500">land first, then <QBricksText /> processes & governs</p>
                </motion.div>
              </div>

              {/* QBricks processes & governs */}
              <div className="w-[330px] flex-none self-center">
                <motion.div
                  data-flow-id="df-hub"
                  {...fadeIn}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="rounded-3xl border-2 border-q-brand bg-white p-5"
                >
                  <p className="mb-1 text-center font-display text-xl leading-none">
                    <QBricksText />
                  </p>
                  <p className="mb-4 mt-2 text-center text-xs font-semibold text-q-brand-deep">Processes & governs the data</p>
                  <div className="space-y-1.5">
                    {processes.map((process) => {
                      const Icon = process.icon;
                      return (
                        <div
                          key={process.title}
                          className={`flex items-start gap-3.5 rounded-2xl border p-3.5 transition-colors ${
                            process.highlight ? "border-transparent bg-[#fdeceb]" : "border-transparent bg-q-panel"
                          }`}
                        >
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${process.highlight ? "bg-q-brand text-white" : "bg-white text-q-brand-deep"}`}>
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-display text-[15px] font-medium leading-tight tracking-tight text-q-ink">{brand(process.title)}</p>
                            <p className={`mt-0.5 text-[12px] leading-snug ${process.highlight ? "text-q-brand-deep" : "text-q-gray-500"}`}>{brand(process.text)}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </div>
          </FlowCanvas>
        </div>
    </DiagramSection>
  );
}
