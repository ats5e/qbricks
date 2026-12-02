import { CapabilityOverview, capabilityIntro, type CapabilityContent } from "@/components/resources/CapabilityOverview";
import { pageMeta } from "@/lib/seo";

// Platform facts as on the live page before the December 2026 overhaul; the shared template
// (opening sentence, four steps, where the work runs) lives in CapabilityOverview.
const content: CapabilityContent = {
  partner: "Alteryx",
  partnerLogo: "/assets/partners/Alteryx.png",
  delivers:
    "delivers them into the stores your Alteryx workflows already read",
  builtFor:
    "Alteryx is built to let analysts prepare, blend and analyse data without code.",
  deliver:
    "Each data product lands in the stores your Alteryx workflows already read: warehouse tables, databases or files, by way of Databricks, Fabric, Snowflake or your own database.",
  keptFor:
    "Your analysts start from governed data, so their time goes on analysis and automation, not on cleaning the same sources again.",
  fits: {
    title: "Built to work with Alteryx, not around it.",
    qbricksHandles: [
      "Connecting to systems of record and creating governed data contracts in the Open Data Contract Standard (ODCS) format",
      "Cleaning, validation and ODCS enforcement",
      "Data products, lineage and agentic metadata",
      "Local, low-cost compute",
    ],
    partnerHandles: [
      "Self-service prep and blending",
      "Spatial, predictive and ML tools",
      "Analytic apps and automation",
      "Reporting and regulatory delivery",
    ],
    complementary:
      "Where Alteryx empowers the analyst, QBricks governs the enterprise source the workflow starts from, so the two are complementary, never competing.",
  },
  cards: [
    {
      title: "Governance, end to end",
      text: "QBricks checks quality and meaning as enterprise data is created. Alteryx governs the analyst's process as it is consumed. Self-service starts from data that is already trusted.",
    },
    {
      title: "Open by default",
      text: "Data products land as open, versioned data sets in the stores your workflows already read, so your data stays portable: readable by Alteryx today and by anything else tomorrow.",
    },
  ],
};

export const metadata = pageMeta({
  title: "QBricks with Alteryx",
  description: capabilityIntro(content),
  path: "/resources/qbricks-alteryx",
  absolute: true,
});

export default function Page() {
  return <CapabilityOverview content={content} />;
}
