import { Crosshair, Handshake, ScanLine, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ScrollFillHeading } from "@/components/ui/scroll-fill-heading";
import { Tilt } from "@/components/ui/tilt";
import { Handshake as AgentHandshake } from "./handshake";
import { Resilience } from "./resilience";

const pillars: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Reliability via Commitments", icon: Handshake, text: "Agents don't just 'try'—they make verifiable promises about outcomes, creating a chain of accountability." },
  { title: "Predictable Behavior", icon: Crosshair, text: "By modeling cooperation as promises, system behavior becomes deterministic rather than probabilistic." },
  { title: "Outcome Governance", icon: ScanLine, text: "Every decision is measured against the initial promise, allowing for instant drift detection and correction." },
];

export function Foundation() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Scientific Foundation" title="What is" accent="Promise Theory?" description="A scientific framework designed to make autonomous systems reliable." />

      <div className="mx-auto mt-16 max-w-5xl text-center">
        <ScrollFillHeading className="!text-xl !leading-snug sm:!text-3xl" parts={[{ text: "Promise Theory is a scientific model describing how autonomous agents cooperate based on the promises they make." }]} />
        <p className="text-body mx-auto mt-6 max-w-3xl text-lg leading-relaxed">
          Unlike traditional command-and-control systems where a central brain forces actions, Promise Theory relies on
          agents operating independently but coordinating through explicit, verifiable commitments. This removes the
          &quot;single point of failure&quot; risk.
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <AgentHandshake />
        <Resilience />
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {pillars.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 0.15} className="h-full">
              <Tilt depth={12} className="h-full">
                <div className="beam-border bg-ink/90 relative h-full overflow-hidden rounded-3xl border border-white/12 p-8">
                  <p.icon aria-hidden strokeWidth={0.6} className="text-accent/15 absolute -right-8 -bottom-8 size-48" />
                  <span className="from-accent-bright to-sky-cta text-ink grid size-14 place-items-center rounded-2xl bg-linear-135 shadow-[0_0_32px_#22d3ee]">
                    <p.icon aria-hidden className="size-7" />
                  </span>
                  <h3 className="relative mt-6 text-xl font-extrabold tracking-tight">{p.title}</h3>
                  <p className="text-body relative mt-3 leading-relaxed">{p.text}</p>
                </div>
              </Tilt>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
