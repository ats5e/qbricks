import { EosEngine } from "@/components/interactive/EosEngine";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "EOS, the engine inside QBricks: our test results",
  description:
    "EOS is the engine inside QBricks. It runs data pipelines with significantly less compute than a cluster. See our own test results and what they mean for the bill.",
  path: "/eos",
  absolute: true,
});

export default function EosPage() {
  return <EosEngine />;
}
