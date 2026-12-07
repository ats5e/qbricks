import { CapabilityOverview, capabilityDescription, type CapabilityContent } from "@/components/resources/CapabilityOverview";
import { pageMeta } from "@/lib/seo";

// Platform facts as on the live page before the December 2026 overhaul; the shared template
// (hero opening, meta description, four steps, where the work runs) lives in CapabilityOverview.
const content: CapabilityContent = {
  partner: "Snowflake",
  partnerLogo: "/assets/partners/Snowflake.png",
  delivers:
    "arrive straight in your Snowflake account",
  builtFor:
    "Snowflake is built to store, share and serve coherent data at scale.",
  deliver:
    "Each data product is delivered as open Apache Iceberg tables, which Snowflake reads natively and catalogues through Apache Polaris, the open catalogue standard it originated. It can also arrive as native Snowflake tables through SQL push-down: running the query where the data already sits.",
  keptFor:
    "Your Snowflake credits are kept for what they are for: serving, applications and Cortex AI.",
  fits: {
    qbricksHandles: [
      "Connecting to your core systems",
      "Checking every record against its data contract",
      "Building the pipelines and the data products",
      "Running that work on low-cost compute",
    ],
    partnerHandles: [
      "Elastic warehousing and serving at scale",
      "Secure data sharing and the Marketplace",
      "Cortex AI and Snowpark workloads",
      "Governance and access with Horizon",
    ],
    complementary:
      "Where Snowflake stores, shares and serves, QBricks prepares and governs what it works from.",
  },
  cards: [
    {
      title: "Governance, end to end",
      text: "QBricks checks quality and meaning as data is created. Snowflake governs access as data is consumed, through Horizon, policies and sharing controls. The data is trusted by the time it lands, and controlled once it is there.",
    },
    {
      title: "Open by default",
      text: "Iceberg is an open table format, so your data stays portable: readable by Snowflake today and by anything else tomorrow.",
    },
  ],
};

export const metadata = pageMeta({
  title: "QBricks works with Snowflake",
  description: capabilityDescription(content),
  path: "/resources/qbricks-snowflake",
  absolute: true,
});

export default function Page() {
  return <CapabilityOverview content={content} />;
}
