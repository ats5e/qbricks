import { pageMeta } from "@/lib/seo";
import { CopyPage, type CopyPageContent } from "../CopyPage";

export const metadata = pageMeta({
  title: "Agents on governed data",
  description:
    "Agents you can run on the data QBricks delivers: build your own, connect the platforms you already use, or put the agents built into QBricks to work.",
  path: "/product/agents",
});

// Copy from David's "QBricks Website Copy: Agents" (25 Oct 2026). Substance is his;
// wording changed only where it broke the glossary in STRATEGY.md section 5 (Dec 2026 review).
const content: CopyPageContent = {
  crumb: "Agents",
  image: "/assets/brand/hero-agents.webp",
  headline: "AI agents that work on checked data, not around it.",
  placing:
    "AI agents are software that carries out tasks for your teams. On QBricks they work on data that has already been checked against rules you agreed in advance, and a person approves wherever a decision matters.",
  introHeading: "Three ways to put agents on governed data.",
  subhead:
    "Put the QBricks Agentic Crew to work, build agents of your own, or connect your governed data to the agentic platforms you already use.",
  intro:
    "Agents are only as trustworthy as the data they act on. In financial services, an agent that reads an unchecked table or skips a control is a liability, not a productivity gain. QBricks gives agents data products: clean, approved data sets that carry their rules, quality score and history. A person approves wherever a decision matters.",
  sections: [
    {
      id: "crew",
      label: "The Agentic Crew, led by Stanley",
      headline: "Meet Stanley, and the crew that runs your data governance.",
      subhead:
        "A team of AI agents built into QBricks that does the repetitive, specialist work of keeping data governed, so your people can focus on the decisions.",
      intro:
        "Governing data at a bank or insurer takes an army: analysts profiling sources, engineers building pipelines, data stewards writing rules, compliance teams mapping regulation. QBricks gives you a crew of agents that does much of that work from day one. Stanley leads the crew, assigning work, checking results and bringing your team in when a human decision is needed. The crew proposes changes to metadata and quality rules, and a person approves every change.",
      more: [{ label: "Meet the Agentic Crew", href: "/product/agentic-crew" }],
    },
    {
      id: "build",
      label: "Build your own agents",
      headline: "Your processes. Your agents. Our guardrails.",
      subhead:
        "Build agents for the work only your institution does, on the same governed data products, controls and audit trail as the QBricks crew.",
      intro:
        "Every institution has processes no off-the-shelf agent will understand: a reconciliation that follows your own rules, a review step unique to your risk framework, a report your regulator asks for in a particular way. QBricks lets you build agents for those processes without giving up control of the data they use.",
      more: [{ label: "Build custom agents", href: "/product/custom-agents" }],
    },
    {
      id: "connect",
      label: "Connect your agent platform",
      headline: "Governed data for every agent you run.",
      subhead:
        "Your customer-facing and operational agents may live on another platform. QBricks supplies them with data that has already passed its checks.",
      intro:
        "Many institutions run agents on specialist agent platforms, such as Wonderful, for customer service across voice, chat and email, or for back-office work. When an agent quotes a balance, a fee or a claim status, that answer needs to come from data your institution can stand behind. QBricks turns the data in your core systems into clean, approved data sets, so the agents that speak for you answer from data that has already been checked.",
    },
  ],
  next: { label: "Read about machine learning", href: "/product/machine-learning" },
};

export default function AgentsPage() {
  return <CopyPage content={content} />;
}
