"use client";

import { CaseShowcase } from "@/components/case-studies/case-showcase";
import { BlogShowcase, type Article } from "@/components/blog/blog-showcase";
import { live } from "@/data/site";

const posts: Article[] = [
  { tag: "Event Intelligence System", title: "What is an Event Intelligence System for IT Operations?", href: live("/blog/what-is-an-event-intelligence-system-for-it-operations/"), image: "/images/blog/what-is-an-event-intelligence-system-for-it-operations.webp" },
  { tag: "Event Intelligence System", title: "Event Intelligence Systems vs AIOps Platforms in 2026", href: live("/blog/event-intelligence-systems-vs-aiops-platforms-2026/"), image: "/images/blog/event-intelligence-systems-vs-aiops-platforms-2026.webp" },
  { tag: "Event Intelligence System", title: "An Event Intelligence System That Eliminates Alert Fatigue", href: live("/blog/event-intelligence-system-that-eliminates-alert-fatigue/"), image: "/images/blog/event-intelligence-system-that-eliminates-alert-fatigue.webp" },
];

// `figure` and `caption` are pulled from each story's own title or summary.
const studies = [
  { title: "Event Intelligence Systems Prevent Outages for FinTech", text: "Scout's Event Intelligence System helped a FinTech cut MTTR by 71%, avoid four major outages, and save $6.4M with AI event correlation.", image: "case-fintech.webp", href: live("/eisfintechcasestudy.html"), figure: "71%", caption: "MTTR cut" },
  { title: "Event Intelligence Systems: From 50 Tools to One Platform", text: "See how event intelligence systems unify 50+ monitoring tools into one platform for faster incident response and reduced alert noise.", image: "case-tools.webp", href: live("/eistoolstoplatformcasestudy.html"), figure: "50+", caption: "tools unified" },
  { title: "How Event Intelligence System Cut Alert Noise by 97%", text: "Discover how the Event Intelligence System reduced alert noise by 97% with smarter event correlation and faster issue detection.", image: "case-noise.png", href: live("/eiscutalertcasestudy.html"), figure: "97%", caption: "less alert noise" },
];

export function EisInsights() {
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

export function EisProof() {
  return (
    <CaseShowcase
      title="Proof that"
      accent="event intelligence"
      after="works"
      description="See how teams use Scout's Event Intelligence System to cut alert noise and prevent costly outages."
      stories={studies.map((s) => ({ title: s.title, text: s.text, image: `/images/eis/${s.image}`, href: s.href, highlight: s.figure, caption: s.caption }))}
    />
  );
}
