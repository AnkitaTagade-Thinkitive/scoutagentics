import { Boxes, Lock, ShieldOff, type LucideIcon } from "lucide-react";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { ScrollFillHeading } from "@/components/ui/scroll-fill-heading";
import { Tilt } from "@/components/ui/tilt";

const problems: { title: string; text: string; icon: LucideIcon; lean: string }[] = [
  { title: "Built in silos", text: "Every team spins up its own agent with its own tools. No shared standards, no reuse — just sprawl.", icon: Boxes, lean: "lg:-rotate-3" },
  { title: "Locked to engineers", text: "If it takes a developer to ship an agent, most good ideas never leave the backlog.", icon: Lock, lean: "lg:translate-y-8 lg:rotate-2" },
  { title: "Ungoverned from birth", text: "Agents reach production with no guardrails, no traceability, and no one who owns them.", icon: ShieldOff, lean: "lg:-rotate-2" },
];

const stats = [
  { value: 94, label: "of execs concerned about agent sprawl" },
  { value: 50, label: "of agents in production go unmonitored" },
  { value: 40, label: "of agentic projects fail by 2027" },
];

export function BuildProblem() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <div aria-hidden className="absolute inset-x-0 top-10 mx-auto h-[34rem] max-w-4xl rounded-full bg-[radial-gradient(ellipse,rgb(248_113_113/0.2),transparent_68%)]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-risk mb-5 text-sm font-semibold tracking-[0.25em] uppercase">The build problem</p>
        <ScrollFillHeading parts={[{ text: "Your teams are already building agents." }]} />
        <p className="mt-3 text-3xl font-extrabold tracking-tight sm:text-[2.75rem]">
          <span data-text="Just not safely." className="glitch text-risk relative inline-block">
            Just not safely.
          </span>
        </p>
        <p className="text-body mx-auto mt-7 max-w-2xl text-lg leading-relaxed">
          The demand to build is everywhere. The safe, standard way to build isn&apos;t — and the gap is filling up with
          sprawl.
        </p>
      </div>

      <ol className="relative mt-16 grid gap-6 lg:grid-cols-3">
        {problems.map((p, i) => (
          <li key={p.title} className={p.lean}>
            <div className="animate-float h-full" style={{ animationDelay: `${-i * 2}s` }}>
              <Reveal delay={i * 0.12} className="h-full">
                <Tilt depth={14} className="h-full">
                  <div className="bg-navy-2/90 border-risk/40 relative h-full overflow-hidden rounded-3xl border border-dashed p-8 shadow-[0_24px_60px_rgb(0_0_0/0.5),0_0_40px_rgb(248_113_113/0.18)]">
                    <span aria-hidden className="text-risk/10 absolute -top-6 -right-2 text-[9rem] leading-none font-extrabold">0{i + 1}</span>
                    <span className="bg-risk/15 text-risk grid size-14 place-items-center rounded-2xl">
                      <p.icon aria-hidden className="size-7" />
                    </span>
                    <h3 className="mt-8 text-xl font-bold">{p.title}</h3>
                    <p className="text-body mt-3 leading-relaxed">{p.text}</p>
                  </div>
                </Tilt>
              </Reveal>
            </div>
          </li>
        ))}
      </ol>

      <dl className="relative mt-24 grid gap-10 text-center md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse items-center">
            <dt className="text-soft mt-2 max-w-60 text-base">{s.label}</dt>
            <dd className="bg-linear-to-b from-white via-red-300 to-red-500 bg-clip-text text-7xl font-extrabold tracking-tighter text-transparent lg:text-8xl">
              <CountUp value={s.value} suffix="%" />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
