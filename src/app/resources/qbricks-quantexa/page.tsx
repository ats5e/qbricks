import { CapabilityOverview, capabilityDescription, type CapabilityContent } from "@/components/resources/CapabilityOverview";
import { pageMeta } from "@/lib/seo";

// Platform facts as on the live page before the December 2026 overhaul; the shared template
// (hero opening, meta description, four steps, where the work runs) lives in CapabilityOverview.
const content: CapabilityContent = {
  partner: "Quantexa",
  partnerLogo: "/assets/partners/Quantexa-dark.png",
  delivers:
    "arrive in Quantexa already mapped to its data model",
  builtFor:
    "Quantexa is built to resolve entities, build networks and reveal context at scale.",
  deliver:
    "Each data product is delivered field-mapped to the Quantexa data model, with full lineage. Sources arrive ready for entity resolution (working out which records refer to the same person or company), not as a mapping project.",
  keptFor:
    "Quantexa's compute stays free for what it is for: resolution, networks and scoring.",
  fits: {
    qbricksHandles: [
      "Connecting to your core systems",
      "Checking every record against its data contract",
      "Building the pipelines and the data products",
      "Field mapping to the Quantexa data model",
      "Running that work on low-cost compute",
    ],
    partnerHandles: [
      "Entity resolution at contextual scale",
      "Network generation and graph analytics",
      "Scoring, alerts and decisioning",
      "Investigations and case work",
    ],
    complementary:
      "Where Quantexa resolves entities, builds networks and supports decisions, QBricks prepares and governs the data it works from.",
  },
  cards: [
    {
      title: "Quality in, confidence out",
      text: "QBricks checks quality and meaning as data is created. Quantexa turns it into context, networks and decisions. Match rates and false positives depend on clean, consistent, well-mapped inputs.",
    },
    {
      title: "Open by default",
      text: "Data products are delivered in open formats with full lineage: consumed by Quantexa today and readable by anything else tomorrow. Your data stays portable, and stays yours.",
    },
  ],
};

export const metadata = pageMeta({
  title: "QBricks works with Quantexa",
  description: capabilityDescription(content),
  path: "/resources/qbricks-quantexa",
  absolute: true,
});

export default function Page() {
  return <CapabilityOverview content={content} />;
}
