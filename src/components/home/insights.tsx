"use client";

import { BlogShowcase, type Article } from "@/components/blog/blog-showcase";
import { live } from "@/data/site";

/** Shared by the home page and the RI² page. */
export const networkArticles: Article[] = [
  { tag: "Network Observability", title: "Complete Guide to AI-Powered Network Monitoring", href: live("/blog/complete-guide-to-ai-powered-network-monitoring/"), date: "Sep 12, 2025", image: "/images/blog/complete-guide-to-ai-powered-network-monitoring.webp" },
  { tag: "Network Observability", title: "Network Observability vs Traditional Monitoring: 2025 Comparison", href: live("/blog/network-observability-vs-traditional-monitoring-2025-comparison/"), image: "/images/blog/network-observability-vs-traditional-monitoring-2025-comparison.webp" },
  { tag: "Network Observability", title: "10 Signs Your Network Monitoring Needs an Upgrade", href: live("/blog/10-signs-your-network-monitoring-needs-an-upgrade/"), image: "/images/blog/10-signs-your-network-monitoring-needs-an-upgrade.webp" },
];

export function Insights() {
  return (
    <BlogShowcase
      title="Latest insights from"
      accent="scout"
      description="Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies."
      articles={networkArticles}
      viewMore
    />
  );
}
