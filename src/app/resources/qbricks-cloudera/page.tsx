import { CapabilityOverview, capabilityDescription, type CapabilityContent } from "@/components/resources/CapabilityOverview";
import { pageMeta } from "@/lib/seo";

// Platform facts as on the live page before the December 2026 overhaul; the shared template
// (hero opening, meta description, four steps, where the work runs) lives in CapabilityOverview.
const content: CapabilityContent = {
  partner: "Cloudera",
  partnerLogo: "/assets/partners/Cloudera_logo.webp",
  delivers:
    "arrive straight in your Cloudera platform",
  builtFor:
    "Cloudera is built to host, serve and govern coherent data at scale.",
  deliver:
    "Each data product is delivered as open Apache Iceberg tables and can be registered through Apache Polaris, an open catalogue.",
  keptFor:
    "Cloudera's compute stays free for what it is for: serving, analytics and AI.",
  fits: {
    qbricksHandles: [
      "Connecting to your core systems",
      "Checking every record against its data contract",
      "Building the pipelines and the data products",
      "Running that work on low-cost compute",
    ],
    partnerHandles: [
      "Hosting and cataloguing at scale",
      "Interactive BI and large analytical queries",
      "Access governance, lineage and audit",
      "Machine learning and enterprise AI",
    ],
    complementary:
      "Where Cloudera hosts, serves and governs access, QBricks prepares and governs what it works from.",
  },
  cards: [
    {
      title: "Governance, end to end",
      text: "QBricks checks quality and meaning as data is created. Cloudera governs access as data is consumed. The data is trusted by the time it lands, and controlled once it is there.",
    },
    {
      title: "Open by default",
      text: "Iceberg is an open table format, so your data stays portable: readable by Cloudera today and by anything else tomorrow.",
    },
  ],
};

export const metadata = pageMeta({
  title: "QBricks works with Cloudera",
  description: capabilityDescription(content),
  path: "/resources/qbricks-cloudera",
  absolute: true,
});

export default function Page() {
  return <CapabilityOverview content={content} />;
}
