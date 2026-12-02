import { CapabilityOverview, capabilityIntro, type CapabilityContent } from "@/components/resources/CapabilityOverview";
import { pageMeta } from "@/lib/seo";

// Platform facts as on the live page before the December 2026 overhaul; the shared template
// (opening sentence, four steps, where the work runs) lives in CapabilityOverview.
const content: CapabilityContent = {
  partner: "Cloudera",
  partnerLogo: "/assets/partners/Cloudera_logo.webp",
  delivers:
    "delivers them straight into your Cloudera platform",
  builtFor:
    "Cloudera is built to host, serve and govern coherent data at scale.",
  deliver:
    "Each data product is delivered as open Apache Iceberg tables and can be registered through Apache Polaris, the open catalog Cloudera has adopted.",
  keptFor:
    "Cloudera's compute stays free for what it is for: serving, analytics and AI.",
  fits: {
    title: "Built to work with Cloudera, not around it.",
    qbricksHandles: [
      "Connecting to systems of record and creating governed data contracts in the Open Data Contract Standard (ODCS) format",
      "Cleaning, validation and ODCS enforcement",
      "Data products, lineage and agentic metadata",
      "Local, low-cost compute",
    ],
    partnerHandles: [
      "Hosting and cataloguing at scale",
      "Interactive BI and large analytical queries",
      "Access governance, lineage and audit",
      "Machine learning and enterprise AI",
    ],
    complementary:
      "Where Cloudera hosts, serves and governs access, QBricks prepares and governs what it works from, so the two are complementary, never competing.",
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
  title: "QBricks with Cloudera",
  description: capabilityIntro(content),
  path: "/resources/qbricks-cloudera",
  absolute: true,
});

export default function Page() {
  return <CapabilityOverview content={content} />;
}
