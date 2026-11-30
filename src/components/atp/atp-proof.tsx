import { CaseShowcase } from "@/components/case-studies/case-showcase";
import { live } from "@/data/site";

/** `highlight` is taken from each story's own summary. */
const cases = [
  { highlight: "AI-powered insight", title: "Intelligent Observability at Scale", text: "A global MSP layered Scout across Broadcom NetOps and AppNeta to turn raw telemetry into contextual, AI-powered insight.", path: "/Network%20Reliability-Case-study.html" },
  { highlight: "Less alert noise", title: "Unifying AI & Observability at Coty", text: "Coty combined Scout with Broadcom DX NetOps to cut alert noise and accelerate decisions across its global IT footprint.", path: "/IT%20Operations-Case-study.html" },
  { highlight: "99.999% uptime", title: "AI-Driven Public Safety", text: "A national emergency communications provider used Scout and Amazon Bedrock to shift from reactive response to proactive, autonomous resolution while maintaining 99.999% uptime.", path: "/Application%20Performance-Case-study.html" },
];

export function AtpProof() {
  return (
    <CaseShowcase
      title="Proof that"
      accent="agentic transformation"
      after="works"
      description="See how teams go from idea to governed, production-ready AI with Scout."
      stories={cases.map((c, i) => ({ title: c.title, text: c.text, image: `/images/atp/case-${i + 1}.webp`, alt: c.title, href: live(c.path), highlight: c.highlight }))}
    />
  );
}
