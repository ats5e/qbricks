import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EcosystemDiagram } from "@/components/diagrams/EcosystemDiagram";
import { DualFlowDiagram } from "@/components/diagrams/DualFlowDiagram";
import { Integrations } from "@/components/interactive/Integrations";
import { PlatformSpotlights } from "@/components/interactive/PlatformSpotlights";
import { QBricksText } from "@/components/ui/QBricksText";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Integrations",
  description:
    "QBricks works with Databricks, Microsoft Fabric, Snowflake and your own on-premise databases across modern data stacks.",
  path: "/integrations",
});

// Site v2: the live page's words, in the redesign's look.
export default function IntegrationsPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      <section className="page-hero relative overflow-hidden pb-[max(22vw,172px)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[max(19vw,150px)]" aria-hidden="true">
          <Image src="/assets/brand/hero-integrations.webp" alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-6">Integrations</p>
          <h1 className="h-display mx-auto max-w-6xl text-balance">Works with the platforms your organisation already runs on.</h1>
          <p className="mx-auto mt-6 max-w-[64rem] text-lg leading-relaxed text-q-gray-700 [text-wrap:pretty] sm:mt-8 sm:text-xl">
            Cloud-agnostic data governance for Databricks, Microsoft Fabric, Snowflake and your own on-premise databases.
            <br />
            <QBricksText /> is built to fit your modern data stack perfectly.
          </p>
        </div>
      </section>

      <EcosystemDiagram firstMentions />

      <Integrations showDescriptions hideHeading />

      <PlatformSpotlights />

      <DualFlowDiagram />

      <div className="container-x pb-20 pt-10 text-center">
        <Link href="/contact" className="btn-primary group">
          Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </main>
  );
}
