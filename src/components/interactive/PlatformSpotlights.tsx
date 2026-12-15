"use client";

import { brand, QBricksText } from "@/components/ui/QBricksText";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { stop } from "@/components/ui/rich";
import {
  AiReadyScene,
  ContractsScene,
  GovernanceScene,
  IntegrationsScene,
  LineageScene,
  WorkflowScene,
} from "@/components/interactive/scenes";

/*
 * Capability spotlight grid — all six partner integrations shown at
 * once (3 across, then 3 below). Each card's imagery is a live animated
 * mini-scene from the QBricks graphics pack, badged with the partner
 * logo, and links through to that partner's capability overview under
 * /resources.
 */

const spotlights = [
  {
    title: "AI-ready products for Databricks",
    href: "/resources/qbricks-databricks",
    scene: AiReadyScene,
    badge: "Q Agent",
    logo: "/assets/partners/Databricks-dark.png",
    partner: "Databricks",
    bullets: [
      "Governed data products registered straight into Unity Catalog",
      "Contracts enforced before anything reaches the lakehouse",
      "Your Databricks compute stays free for analytics, ML and AI",
    ],
  },
  {
    title: "Contract-enforced data for Microsoft Fabric",
    href: "/resources/qbricks-fabric",
    scene: ContractsScene,
    badge: "ODCS",
    logo: "/assets/partners/Fabric-dark.png",
    partner: "Microsoft Fabric",
    bullets: [
      "Open Delta Parquet landed straight into OneLake",
      "Read instantly by Power BI in Direct Lake mode",
      "Fabric capacity stays free for Copilot and Real-Time Intelligence",
    ],
  },
  {
    title: "Open delivery into Snowflake",
    href: "/resources/qbricks-snowflake",
    scene: IntegrationsScene,
    badge: "Integrations",
    logo: "/assets/partners/Snowflake.png",
    partner: "Snowflake",
    bullets: [
      "Apache Iceberg tables Snowflake reads natively via Polaris",
      "No credits burned on transformation warehouses",
      "Snowflake stays free for serving, apps and Cortex AI",
    ],
  },
  {
    title: "Entity-ready data for Quantexa",
    href: "/resources/qbricks-quantexa",
    scene: LineageScene,
    badge: "Lineage",
    logo: "/assets/partners/Quantexa-dark.png",
    partner: "Quantexa",
    bullets: [
      "Products delivered field-mapped to the Quantexa data model",
      "Higher match rates, fewer false positives, full lineage",
      "From system of record to resolved entity in hours",
    ],
  },
  {
    title: "Governed foundations for Cloudera",
    href: "/resources/qbricks-cloudera",
    scene: GovernanceScene,
    badge: "Live audit",
    logo: "/assets/partners/Cloudera_logo.webp",
    partner: "Cloudera",
    bullets: [
      "ODCS enforced at ingestion, before anything reaches the platform",
      "End-to-end governance with a live, streaming audit trail",
      "Open Iceberg tables, registered through Apache Polaris",
    ],
  },
  {
    title: "Analyst-ready data for Alteryx",
    href: "/resources/qbricks-alteryx",
    scene: WorkflowScene,
    badge: "Workflow",
    logo: "/assets/partners/Alteryx.png",
    partner: "Alteryx",
    bullets: [
      "Governed products landed in the stores your workflows already read",
      "No more hundreds of workflows re-cleaning the same sources",
      "Self-service that starts from trust instead of creating it",
    ],
  },
];

export function PlatformSpotlights() {
  return (
    <section id="platform-spotlights" className="section-y-sm scroll-mt-24 border-t border-black/5 bg-white">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-3">Works with your stack</p>
          <h2 className="h-section">{stop("Trusted data, wherever it lands.")}</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-q-gray-700 lg:mt-8">
            <QBricksText /> sits upstream of Databricks, Microsoft Fabric, Snowflake, Quantexa, Cloudera and Alteryx, delivering contract-enforced data products, in open formats, straight into the platform you already run.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
          {spotlights.map((card, index) => {
            const Scene = card.scene;
            return (
              <li key={card.title}>
                <Reveal delay={(index % 3) * 0.08} className="h-full">
                  <Link href={card.href} className="tile group flex h-full flex-col transition-colors hover:bg-q-panel-hover">
                    {/* Imagery: the live mini-scene, badged with the partner logo */}
                    <div className="relative h-72 flex-none px-5 pt-6">
                      <div className="h-full transition-transform duration-700 group-hover:-translate-y-1">
                        <Scene badge={card.badge} logo={card.logo} logoAlt={card.partner} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col px-6 pb-7 pt-7 sm:px-7">
                      <p className="text-sm font-semibold text-q-brand-deep">Capability overview · {card.partner}</p>
                      <h3 className="mt-2 font-display text-[1.375rem] font-medium leading-snug tracking-tight text-q-ink lg:text-2xl">{brand(card.title)}</h3>
                      <ul className="mt-5 space-y-3">
                        {card.bullets.map((item) => (
                          <li key={item} className="flex items-start gap-3 leading-relaxed text-q-gray-700">
                            <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-q-brand" aria-hidden="true" />
                            <span>{brand(item)}</span>
                          </li>
                        ))}
                      </ul>
                      <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-q-brand-deep">
                        Read the capability overview
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
