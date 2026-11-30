"use client";

// This page's blog and case study content. Both layouts are shared components (custom).
import { CaseShowcase } from "@/components/case-studies/case-showcase";
import { BlogShowcase, type Article } from "@/components/blog/blog-showcase";
import { live } from "@/data/site";

const posts: Article[] = [
  { tag: "Promise Theory", title: "Promise Theory Benefits for a Reliable Agentic Workforce", href: live("/blog/promise-theory-benefits-for-a-reliable-agentic-workforce/"), alt: "Promise Theory Benefits for a Reliable Agentic Workforce", image: "/images/blog/promise-theory-benefits-for-a-reliable-agentic-workforce-wide.webp" },
  { tag: "Promise Theory", title: "How to Combine Promise Theory with Swarm Intelligence Agents", href: live("/blog/how-to-combine-promise-theory-with-swarm-intelligence-agents/"), image: "/images/blog/how-to-combine-promise-theory-with-swarm-intelligence-agents-wide.webp" },
  { tag: "Agent Studio", title: "Agent Governance Explained: An Enterprise Framework for AI Agents", href: live("/blog/ai-agent-governance-enterprise-framework/"), image: "/images/blog/ai-agent-governance-enterprise-framework-wide.webp" },
];

export function HcInsights() {
  return (
    <BlogShowcase
      title="Latest insights on"
      accent="governed AI workforces"
      description="Explore expert perspectives on coordinating, governing, and scaling AI agents in the enterprise."
      articles={posts}
    />
  );
}

/** `highlight` is taken from each story's own title or summary. */
const cases = [
  { highlight: "One reliability score", title: "Multi-Cloud Visibility for a Global Retailer", text: "A global retailer uses Scout to unify multi-cloud observability into a single reliability score with predictive insights, reducing noise and speeding incident resolution.", path: "/MultiCloudVisibilityCaseStudy.html", image: "/images/mission-control/case-multicloud.webp" },
  { highlight: "Faster MTTR", title: "Global Logistics Incident Response Automation", text: "Scout and AppNeta gave a global logistics team real-time visibility, AI-driven monitoring, and faster MTTR to prevent delays and improve delivery reliability.", path: "/GlobalLogisticCaseStudy.html", image: "/images/mission-control/case-logistics.webp" },
  { highlight: "One command hub", title: "Fortune 200 Reliability with Scout + Broadcom NetOps", text: "Delivering executive-ready reliability at a Fortune 200 manufacturer with Scout and Broadcom NetOps — one command hub for the whole operation.", path: "/Fortune200Reliability.html", image: "/images/case-8.jpg" },
];

export function HcProof() {
  return (
    <CaseShowcase
      title="Proof that"
      accent="Scout"
      after="delivers"
      description="See how teams get complete visibility and control over their AI workforce and IT operations using Scout."
      stories={cases.map((c) => ({ title: c.title, text: c.text, image: c.image, alt: c.title, href: live(c.path), highlight: c.highlight }))}
    />
  );
}
