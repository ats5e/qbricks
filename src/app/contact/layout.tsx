import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Request a demo",
  description:
    "Request a demo of QBricks. Pick one data job you already run. We run it and show you the compute bill before and after.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
