import { Sustainability } from "@/components/interactive/Sustainability";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Sustainability: less compute, less carbon",
  description:
    "QBricks runs the same pipeline work on far less compute, so it uses less energy. Our modelled example shows 88% less energy a year. Not a prediction.",
  path: "/sustainability",
});

export default function SustainabilityPage() {
  return <Sustainability />;
}
