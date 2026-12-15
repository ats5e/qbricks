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

// The glass band at the foot of the hero, at the same height as every other page hero.
const HERO_BAND = "clamp(170px, 20vw, 320px)";

// Site v2: the live page's words, in the redesign's look.
export default function IntegrationsPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-q-brand/30 selection:text-q-ink">
      <section className="page-hero relative overflow-hidden" style={{ paddingBottom: `calc(${HERO_BAND} + 2rem)` }}>
        <div className="pointer-events-none absolute inset-x-0 bottom-0" style={{ height: HERO_BAND }} aria-hidden="true">
          <Image src="/assets/brand/hero-integrations.webp" alt="" fill priority className="object-cover" style={{ objectPosition: "50% 80%" }} sizes="100vw" />
        </div>

        <div className="container-x relative z-10 text-center">
          <p className="eyebrow mb-5">Integrations</p>
          <h1 className="h-display mx-auto max-w-5xl text-balance">Works with the platforms your organisation already runs on.</h1>
          <p className="lede mx-auto mt-6 max-w-3xl [text-wrap:pretty] sm:mt-7">
            Cloud-agnostic data governance for Databricks, Microsoft Fabric, Snowflake and your own on-premise databases.
            <br />
            <QBricksText /> is built to fit your modern data stack perfectly.
          </p>
        </div>
      </section>

      <EcosystemDiagram firstMentions />

      <Integrations showDescriptions hideHeading />

      {/* The capability overviews sit on a full-bleed grey band (their tiles turn white), so the two card
          grids on this page alternate tone instead of repeating the same composition back to back. */}
      <div className="band-panel [&>section]:!border-t-0 [&>section]:!bg-transparent [&>section]:!py-20 md:[&>section]:!py-28 lg:[&>section]:!py-32">
        <PlatformSpotlights />
      </div>

      <DualFlowDiagram />

      {/* The demo button belongs to the centred two-routes diagram above it, so it sits close under it. */}
      <div className="container-x pb-24 pt-2 text-center lg:pb-32">
        <Link href="/contact" className="btn-primary group">
          Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </main>
  );
}
