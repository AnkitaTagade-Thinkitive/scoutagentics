"use client";

import { CaseShowcase } from "@/components/case-studies/case-showcase";
import { BlogShowcase } from "@/components/blog/blog-showcase";
import { networkArticles } from "@/components/home/insights";
import { live } from "@/data/site";

export function RpiInsights() {
  return (
    <BlogShowcase
      title="Latest insights"
      accent="from scout"
      description="Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies."
      articles={networkArticles}
      viewMore
    />
  );
}

const studies = [
  { title: "SLA-Driven Reliability Insights for MSPs", text: "A growing MSP used Scout's RI² score and AI-driven insights to standardize reliability reporting across cloud, networks, and apps.", image: "case-5", href: live("/sladrivenreliabilitycasestudy.html") },
  { title: "Predictive Maintenance with AI Observability", text: "A manufacturer used Scout's RI² Index and AI reliability analytics to predict failures, cut downtime, and align ops with business risk.", image: "case-7", href: live("/predictivemaintenancecasestudy.html") },
  { title: "Telecom IT Simplification with AI Observability", text: "See how a telecom provider unified tool sprawl into one Reliability Intelligence Index (RI² score), cut alert noise, and sped up RCA with Scout.", image: "case-10", href: live("/chaostoclaritycasestudy.html") },
];

export function RpiProof() {
  return (
    <CaseShowcase
      title="Proof that"
      accent="reliability scoring"
      after="works"
      description="See how teams use Scout's Reliability Intelligence Index to unify metrics and prove business impact."
      stories={studies.map((s) => ({ title: s.title, text: s.text, image: `/images/rpi/${s.image}.jpg`, href: s.href }))}
    />
  );
}
