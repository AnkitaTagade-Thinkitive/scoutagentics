"use client";

// This page's blog and case study content. Both layouts are shared components (custom).
import { CaseShowcase } from "@/components/case-studies/case-showcase";
import { BlogShowcase, type Article } from "@/components/blog/blog-showcase";
import { live } from "@/data/site";

const posts: Article[] = [
  { tag: "Event Intelligence System", title: "Event Intelligence System for Hybrid Cloud Monitoring", href: live("/blog/event-intelligence-system-for-hybrid-cloud-monitoring/"), alt: "Secure hybrid network for multi-cloud services", image: "/images/blog/event-intelligence-system-for-hybrid-cloud-monitoring.webp" },
  { tag: "Reliability Intelligence Index (RI²)", title: "Bridging the Gap Between IT Metrics and Business Outcomes", href: live("/blog/bridging-the-gap-between-it-metrics-and-business-outcomes/"), image: "/images/blog/bridging-the-gap-between-it-metrics-and-business-outcomes.webp" },
  { tag: "Agent Studio", title: "Agent Governance Explained: An Enterprise Framework for AI Agents", href: live("/blog/ai-agent-governance-enterprise-framework/"), image: "/images/blog/ai-agent-governance-enterprise-framework-wide.webp" },
];

export function RcInsights() {
  return (
    <BlogShowcase
      title="Latest insights on"
      accent="legacy applications"
      description="Explore expert perspectives on hybrid environments, dependency visibility, and modernizing with less risk."
      articles={posts}
    />
  );
}

/** `highlight` is taken from each story's own title or summary. */
const cases = [
  { highlight: "30% lower monitoring cost", title: "Cut Monitoring Costs 30% with Scout Observability", text: "An enterprise cut monitoring spend by 30% and improved IT service reliability using Scout's RI² score, AI RCA, and forecasting.", path: "/unifiedobservabilityplatformcasestudy.html", alt: "Cut Monitoring Costs 30% with Scout Observability" },
  { highlight: "Reliability across hybrid", title: "Hybrid Reliability Monitoring Case Study", text: "Combining Broadcom DX Operational Intelligence with Scout's RI², the enterprise standardized service-level reliability across hybrid environments.", path: "/HybridReliabilityCaseStudy.html", alt: "Hybrid Reliability Monitoring Case Study" },
  { highlight: "A smoother migration", title: "Cloud Migration Reliability with Scout", text: "A large-scale enterprise used Scout's RI² score plus predictive reliability forecasting to smooth out their cloud migration.", path: "/cloudmigrationcasestudy.html", alt: "Cloud Migration Reliability with Scout" },
];

export function RcProof() {
  return (
    <CaseShowcase
      title="Real-world results"
      accent="with RecodeIT"
      description="Discover how teams use RecodeIT to understand legacy applications, identify performance improvement opportunities, and make informed decisions about their mainframe environments."
      stories={cases.map((c, i) => ({ title: c.title, text: c.text, image: `/images/recodeit/case-${i + 1}.webp`, alt: c.alt, href: live(c.path), highlight: c.highlight }))}
    />
  );
}
