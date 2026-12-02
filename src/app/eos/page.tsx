import { EosEngine } from "@/components/interactive/EosEngine";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "EOS",
  description:
    "EOS is the engine inside QBricks. In our own test runs, not independently audited: 1 TB of raw CSV ingested in 50.6 seconds (single run, nine cloud machines) and 866M records through 22 TPC-H-derived queries in 14.5 seconds on one machine.",
  path: "/eos",
});

export default function EosPage() {
  return <EosEngine />;
}
