"use client";

// This page's blog and case study content. Both layouts are shared components (custom).
import { CaseShowcase } from "@/components/case-studies/case-showcase";
import { BlogShowcase, type Article } from "@/components/blog/blog-showcase";
import { live } from "@/data/site";

const posts: Article[] = [
  { tag: "Reliability Intelligence Index", title: "Bridging the Gap Between IT Metrics and Business Outcomes", href: live("/blog/bridging-the-gap-between-it-metrics-and-business-outcomes/"), alt: "Bridging the Gap Between IT Metrics and Business Outcomes", image: "/images/blog/bridging-the-gap-between-it-metrics-and-business-outcomes.webp" },
  { tag: "Promise Theory", title: "Promise Theory for Achieving ISO 42001 Compliance in Agents", href: live("/blog/promise-theory-for-achieving-iso-42001-compliance-in-agents/"), image: "/images/blog/promise-theory-for-achieving-iso-42001-compliance-in-agents-wide.webp" },
  { tag: "Agent Studio", title: "Agent Governance Explained: An Enterprise Framework for AI Agents", href: live("/blog/ai-agent-governance-enterprise-framework/"), image: "/images/blog/ai-agent-governance-enterprise-framework-wide.webp" },
];

export function AssessmentInsights() {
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

/** `highlight` is taken from each story's own title or summary. */
const cases = [
  { highlight: "45% less downtime", title: "Reduce Downtime 45% with Predictive Analytics", text: "Scout reduced downtime by 45% by unifying infrastructure, application, and network telemetry into a predictive reliability score.", path: "/ReliabilityAnalyticsCaseStudy.html" },
  { highlight: "One RI² score", title: "IT Reliability Reporting for Financial Firms", text: "A large financial institution unified fragmented uptime reporting into a single, business-readable RI² score for IT and executives alike.", path: "/itreliabilityreporting.html" },
  { highlight: "Business continuity", title: "Business Continuity with Reliability Intelligence Index", text: "A large-scale enterprise leveraged Scout's RI² and predictive reliability forecasting for a smooth cloud migration while maintaining business continuity.", path: "/strengtheningbusinesscasestudy.html" },
];

export function AssessmentProof() {
  return (
    <CaseShowcase
      title="Proof that"
      accent="reliability scoring"
      after="works"
      description="See how teams use Scout's Reliability Intelligence Index (RI²) to unify metrics and prove business impact."
      stories={cases.map((c, i) => ({ title: c.title, text: c.text, image: `/images/assessment/case-${i + 1}.webp`, alt: c.title, href: live(c.path), highlight: c.highlight }))}
    />
  );
}
