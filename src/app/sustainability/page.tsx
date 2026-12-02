import { Sustainability } from "@/components/interactive/Sustainability";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Sustainability",
  description:
    "Less compute, less carbon. QBricks runs the same pipeline work on far less compute, so it uses less energy. Our worked example models 88% less energy a year for one pipeline. Modelled scenarios, not predictions.",
  path: "/sustainability",
});

export default function SustainabilityPage() {
  return <Sustainability />;
}
