import { CapabilityOverview, capabilityIntro, type CapabilityContent } from "@/components/resources/CapabilityOverview";
import { pageMeta } from "@/lib/seo";

// Platform facts as on the live page before the December 2026 overhaul; the shared template
// (opening sentence, four steps, where the work runs) lives in CapabilityOverview.
const content: CapabilityContent = {
  partner: "Microsoft Fabric",
  partnerShort: "Fabric",
  partnerLogo: "/assets/partners/Fabric-dark.png",
  delivers:
    "lands them in Microsoft Fabric, ready for Power BI and Copilot",
  builtFor:
    "Microsoft Fabric is built to unify storage, BI and AI on one SaaS foundation.",
  deliver:
    "Each data product lands as open Delta Parquet in OneLake, where Fabric stores its data. It is the format Fabric reads natively, so Power BI reads it in Direct Lake mode with no import and no translation.",
  keptFor:
    "Your Fabric capacity stays free for what it is for: Power BI, Real-Time Intelligence and Copilot.",
  fits: {
    title: "Built to work with Fabric, not around it.",
    qbricksHandles: [
      "Connecting to systems of record and creating governed data contracts in the Open Data Contract Standard (ODCS) format",
      "Cleaning, validation and ODCS enforcement",
      "Data products, lineage and agentic metadata",
      "Local, low-cost compute",
    ],
    partnerHandles: [
      "OneLake storage, shortcuts and mirroring",
      "Power BI with Direct Lake",
      "Real-Time Intelligence and eventstreams",
      "Copilot and AI experiences",
    ],
    complementary:
      "Where Fabric stores, serves and analyses, QBricks prepares and governs what it works from, so the two are complementary, never competing.",
  },
  cards: [
    {
      title: "Governance, end to end",
      text: "QBricks checks quality and meaning as data is created. Fabric governs discovery and access as data is consumed, through domains, workspaces and Purview. The data is trusted by the time it lands in OneLake, and controlled once it is there.",
    },
    {
      title: "Open by default",
      text: "Delta Parquet is an open format, so your data stays portable: readable by Fabric today and by anything else tomorrow.",
    },
  ],
};

export const metadata = pageMeta({
  title: "QBricks with Microsoft Fabric",
  description: capabilityIntro(content),
  path: "/resources/qbricks-fabric",
  absolute: true,
});

export default function Page() {
  return <CapabilityOverview content={content} />;
}
