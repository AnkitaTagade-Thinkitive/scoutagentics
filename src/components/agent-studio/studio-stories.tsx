"use client";

import { CaseShowcase } from "@/components/case-studies/case-showcase";
import { Handshake, Lock } from "lucide-react";
import { BlogShowcase, type Article } from "@/components/blog/blog-showcase";
import { live } from "@/data/site";

const articles: Article[] = [
  { tag: "Agent Studio", title: "Agent Governance Explained: An Enterprise Framework for AI Agents", href: live("/blog/ai-agent-governance-enterprise-framework/"), image: "/images/blog/ai-agent-governance-enterprise-framework-wide.webp" },
  { tag: "Agent Studio", title: "Trusted AI Agents: A Framework for Enterprise Teams", icon: Handshake },
  { tag: "Agent Studio", title: "AI Agent Security: Closing the Enterprise Trust Gap", icon: Lock },
];

const studies = [
  { title: "Coordinating Multi-Agents with Promise Theory", text: "Scout used Promise Theory to coordinate autonomous AI agents through verifiable promises and continuous trust verification.", image: "case-multi", href: live("/multiagentpromisethoerycasestudy.html") },
  { title: "Stopping Agent Drift with Promise Theory Governance", text: "Scout used Promise Theory governance to detect agent drift, prevent out-of-scope actions, and verify autonomous decisions before execution.", image: "case-drift", href: live("/agentdriftpromisetheorycasestudy.html") },
  { title: "Scaling Swarm Agents Using Promise Theory", text: "A US pharma distributor scaled from 25 to over 1,000 swarm agents with Promise Theory, cutting coordination latency from 9.1s to 220ms.", image: "case-swarm", href: live("/swarmagentpromisetheorycasestudy.html") },
];

export function StudioInsights() {
  return (
    <BlogShowcase
      title="Latest insights on"
      accent="agent governance"
      description="Explore expert perspectives on building, securing, and governing AI agents in the enterprise."
      articles={articles}
    />
  );
}

export function StudioProof() {
  return (
    <CaseShowcase
      title="Proof that"
      accent="governed agents"
      after="work"
      description="See how teams use Scout's Promise Engine to build, coordinate, and govern autonomous AI agents."
      stories={studies.map((s) => ({ title: s.title, text: s.text, image: `/images/agent-studio/${s.image}.webp`, href: s.href }))}
    />
  );
}
