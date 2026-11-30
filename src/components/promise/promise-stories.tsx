"use client";

import { CaseShowcase } from "@/components/case-studies/case-showcase";
import { BlogShowcase, type Article } from "@/components/blog/blog-showcase";
import { live } from "@/data/site";

const posts: Article[] = [
  { tag: "Promise Theory", title: "Promise Theory for Multi-Agent AI Systems", href: live("/blog/promise-theory-for-multi-agent-ai-systems/"), image: "/images/blog/promise-theory-for-multi-agent-ai-systems.webp" },
  { tag: "Promise Theory", title: "What is Promise Theory for Governing Autonomous Agents", href: live("/blog/promise-theory-governing-agentic-ai-systems/"), image: "/images/blog/promise-theory-governing-agentic-ai-systems.webp" },
  { tag: "Promise Theory", title: "Promise Theory for Agent Coordination and Accountability", href: live("/blog/promise-theory-for-agent-coordination-and-accountability/"), image: "/images/blog/promise-theory-for-agent-coordination-and-accountability.webp" },
];

export function PromiseInsights() {
  return (
    <BlogShowcase
      title="Latest insights from"
      accent="scout"
      description="Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies."
      articles={posts}
      viewMore
    />
  );
}

const studies = [
  { title: "Stopping Agent Drift with Promise Theory Governance", text: "Scout used Promise Theory governance to detect agent drift, prevent out-of-scope actions, and verify autonomous decisions before execution.", image: "/images/promise/case-drift.webp", href: live("/agentdriftpromisetheorycasestudy.html") },
  { title: "Passing ISO/IEC 42001 Audits with Promise Theory Governance", text: "Scout uses Promise Theory to enforce AI controls, improve decision traceability, automate audit evidence, and support ISO/IEC 42001 compliance.", image: "/images/promise/case-iso.webp", href: live("/iso42001promisetheorycasestudy.html") },
  { title: "Scaling Swarm Agents Using Promise Theory", text: "A US pharma distributor scaled from 25 to over 1,000 swarm agents with Promise Theory, cutting coordination latency from 9.1s to 220ms.", image: "/images/promise/case-swarm.webp", href: live("/swarmagentpromisetheorycasestudy.html") },
];

export function PromiseProof() {
  return (
    <CaseShowcase
      title="Proof that"
      accent="Promise Theory"
      after="works"
      description="See how teams use Scout's Promise Engine to govern, verify, and scale autonomous AI agents."
      stories={studies}
    />
  );
}
