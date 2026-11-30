import { ShieldCheck } from "lucide-react";
import { gradientText, SectionHeading } from "@/components/home/section-heading";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";

const metrics = [
  { value: 90, label: "Customizable subagents" },
  { value: 110, label: "Capabilities" },
  { value: 20, label: "Supervisory platform agents your agents join" },
];

const pillars = [
  "Explainable AI",
  "Human-in-the-loop controls",
  "Policy enforcement",
  "Agent traceability",
  "Enterprise-grade security",
  "Swarm intelligence",
  "Built on Promise Theory",
];

export function TrustedAgents() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <dl className="grid gap-5 md:grid-cols-3">
        {metrics.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.12} className="h-full">
            <div className="beam-border bg-ink/80 relative flex h-full flex-col-reverse items-center justify-end rounded-3xl border border-white/10 px-6 py-10 text-center">
              <dt className="text-soft mt-2 text-lg">{m.label}</dt>
              <dd className={`${gradientText} text-8xl font-extrabold tracking-tighter drop-shadow-[0_0_30px_rgb(34_211_238/0.5)]`}>
                <CountUp value={m.value} />
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>

      <div className="mt-28">
        <SectionHeading
          eyebrow="Governed by default"
          title="Build agents you can"
          accent="actually trust."
          description="Governance isn't bolted on at the end. Every agent you design in the Studio is explainable, accountable, and under policy — from day one."
        />
      </div>

      {/* A turning 3D ring of safeguards around a shield (custom). */}
      <div className="ring-stage relative mt-10 [--radius:150px] sm:[--radius:270px] lg:[--radius:390px] motion-safe:h-[30rem] motion-safe:[perspective:1400px]">
        {/* One shared 3D space, so cards are depth-sorted against the shield and pass behind it.
            Do not add overflow, opacity or filter here: any of them flattens the 3D space. */}
        <div className="ring-scene relative motion-safe:h-full motion-safe:[transform-style:preserve-3d]">
        <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center motion-reduce:hidden">
          {/* Smaller on narrow screens so it stays inside the ring of cards. */}
          <div className="relative grid size-44 place-items-center sm:size-72">
            <span className="animate-gyro-x border-accent/60 absolute inset-0 rounded-full border-2" />
            <span className="animate-gyro-y border-accent-bright/50 absolute inset-3 rounded-full border-2" />
            <span className="animate-gyro-z border-sky-cta/60 absolute inset-6 rounded-full border-2 border-dashed" />
            <span className="from-brand to-ink relative grid size-24 sm:size-32 place-items-center rounded-full bg-linear-160 shadow-[0_0_80px_#22d3ee]">
              <ShieldCheck className="text-accent-bright size-16" strokeWidth={1.5} />
            </span>
          </div>
        </div>
        <ul className="flex flex-wrap justify-center gap-3 motion-safe:animate-ring motion-safe:absolute motion-safe:inset-0 motion-safe:[transform-style:preserve-3d]">
          {pillars.map((p, i) => (
            <li
              key={p}
              data-label={p}
              className="ring-item beam-border bg-navy-2/95 border-accent/40 relative flex items-center justify-center motion-safe:[transform-style:preserve-3d] rounded-2xl border px-5 py-4 text-center font-bold shadow-[0_0_34px_rgb(34_211_238/0.3)] motion-safe:absolute motion-safe:top-[calc(50%-2.5rem)] motion-safe:left-[calc(50%-5.5rem)] motion-safe:h-20 motion-safe:w-44 motion-safe:text-[15px]"
              style={{ "--angle": `${((i * 360) / pillars.length).toFixed(3)}deg` } as React.CSSProperties}
            >
              <span className="ring-front">{p}</span>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
