"use client";

import { BlogShowcase, type Article } from "@/components/blog/blog-showcase";
import { live } from "@/data/site";

const posts: Article[] = [
  { tag: "Promise Theory", title: "Promise Theory for Achieving ISO 42001 Compliance in Agents", href: live("/blog/promise-theory-for-achieving-iso-42001-compliance-in-agents/"), alt: "Promise Theory for Achieving ISO 42001 Compliance in Agents", image: "/images/blog/promise-theory-for-achieving-iso-42001-compliance-in-agents-wide.webp" },
  { tag: "Agent Studio", title: "Agent Governance Explained: An Enterprise Framework for AI Agents", href: live("/blog/ai-agent-governance-enterprise-framework/"), image: "/images/blog/ai-agent-governance-enterprise-framework-wide.webp" },
  { tag: "Reliability Intelligence Index (RI²)", title: "Bridging the Gap Between IT Metrics and Business Outcomes", href: live("/blog/bridging-the-gap-between-it-metrics-and-business-outcomes/"), image: "/images/blog/bridging-the-gap-between-it-metrics-and-business-outcomes.webp" },
];

export function AtpInsights() {
  return (
    <BlogShowcase
      title="Latest insights on"
      accent="agentic transformation"
      description="Explore expert perspectives on governing AI agents, proving business impact, and building trust into your AI transformation."
      articles={posts}
    />
  );
}
