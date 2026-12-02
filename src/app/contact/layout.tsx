import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Request a demo",
  description:
    "Request a demo of QBricks. Give us one real data job. We will run it and show you the compute bill before and after.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
