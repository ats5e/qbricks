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
    qbricksHandles: [
      "Connecting to your systems of record",
      "Checking every record against its data contract",
      "Building the pipelines and the data products",
      "Running that work on low-cost compute",
    ],
    partnerHandles: [
      "Self-service prep and blending",
      "Spatial, predictive and ML tools",
      "Analytic apps and automation",
      "Reporting and regulatory delivery",
    ],
    complementary:
      "Where Alteryx lets analysts prepare and analyse data, QBricks prepares and governs what they work from.",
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
  title: "QBricks works with Alteryx",
  description: capabilityIntro(content),
  path: "/resources/qbricks-alteryx",
  absolute: true,
});

export default function Page() {
  return <CapabilityOverview content={content} />;
}
