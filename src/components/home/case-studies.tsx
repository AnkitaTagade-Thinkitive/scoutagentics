import { CaseShowcase } from "@/components/case-studies/case-showcase";
import { live } from "@/data/site";

const studies = [
  {
    title: "Reducing Downtime for a Manufacturing Company",
    text: "Scout and Amazon Bedrock reduced alert fatigue, improved uptime, and strengthened compliance across a demanding operational environment.",
    image: "/images/case-4.jpg",
    href: live("/SecuringHealthcareCaseStudy.html"),
  },
  {
    title: "Improving Customer Experience for an E-Commerce Platform",
    text: "Scout boosted e-commerce customer experience with AI-driven monitoring, real-time alerts, and reliability insights for retail teams.",
    image: "/images/case-5.jpg",
    href: live("/Customer%20Experience-Case-study.html"),
  },
  {
    title: "Fortune 200 Reliability with Scout + Broadcom NetOps",
    text: "Delivering executive-ready reliability at a Fortune 200 manufacturer with Scout and Broadcom NetOps.",
    image: "/images/case-8.jpg",
    href: live("/Fortune200Reliability.html"),
  },
];

export function CaseStudies() {
  return (
    <CaseShowcase
      title="Proof that"
      accent="governed AI"
      after="works"
      description="See how teams run AI agents with confidence, clarity, and control using Scout."
      stories={studies}
    />
  );
}
