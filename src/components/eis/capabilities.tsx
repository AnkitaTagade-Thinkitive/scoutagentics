import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Tilt } from "@/components/ui/tilt";
import { CapabilityArt } from "./capability-art";

const capabilities = [
  { title: "Real-Time Event Correlation", text: "Automatically groups related events across all domains using AI-powered dependency mapping. Reduces thousands of alerts to actionable incidents with clear relationships." },
  { title: "Cross-Domain Visibility", text: "Unified view across network, application, infrastructure, and cloud layers. See the complete picture of your operational health in a single pane of glass." },
  { title: "Predictive Incident Detection", text: "Machine learning models forecast potential incidents 15-30 minutes before they occur. Prevent failures instead of reacting to them, protecting SLAs proactively." },
  { title: "Automated Root Cause Analysis", text: "AI-powered RCA identifies the primary source of failures within minutes. Dependency graphs show exactly how issues propagate through your infrastructure." },
  { title: "Intelligent Alert Orchestration", text: "AI-powered noise suppression, alert deduplication, and smart routing ensure only high-impact incidents reach the right team at the right time. Reduce alert volume by up to 85% while accelerating response." },
  { title: "Business Impact Mapping", text: "Correlates technical events to business services, revenue streams, and customer segments. Understand the real business impact of every incident immediately." },
];

export function Capabilities() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Enterprise Grade" title="Core" accent="Capabilities" description="Everything you need for intelligent event management" />
      <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => (
          <li key={c.title}>
            <Reveal delay={(i % 3) * 0.12} className="h-full">
              <Tilt depth={9} className="h-full">
                <SpotlightCard className="bg-ink/85 flex h-full flex-col rounded-3xl shadow-[0_30px_70px_rgb(0_0_0/0.45)]">
                  <div className="h-44 border-b border-white/10 bg-[radial-gradient(circle_at_50%_60%,rgb(12_105_131/0.55),transparent_75%)] p-4">
                    <CapabilityArt kind={i} />
                  </div>
                  <div className="relative flex-1 p-7">
                    <h3 className="text-lg font-bold">{c.title}</h3>
                    <p className="text-body mt-3 text-[15px] leading-relaxed">{c.text}</p>
                  </div>
                </SpotlightCard>
              </Tilt>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
