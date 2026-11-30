import { Activity, ArrowRight, Bot } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Tilt } from "@/components/ui/tilt";
import { cn } from "@/lib/utils";
import { EventsVisual } from "./events-visual";
import { StudioVisual } from "./studio-visual";

const pillars = [
  {
    icon: Bot,
    visual: StudioVisual,
    eyebrow: "Scout for Agent Management",
    title: "Agent Studio",
    subtitle: "Build, deploy, and govern AI agents.",
    text: "The studio where you design intelligent agents, orchestrate their workflows, and apply governance across the full lifecycle — from first build to production.",
    link: { label: "Explore Agent Studio", href: "/feature/agentstudio" },
    chip: "from-indigo-500 to-indigo-800 shadow-[0_12px_34px_rgb(99_102_241/0.6)]",
    tone: "text-indigo-300",
    button: "from-indigo-500 to-sky-500 hover:shadow-[0_12px_34px_rgb(99_102_241/0.6)]",
    shell: "border-indigo-300/30 shadow-[0_40px_90px_rgb(0_0_0/0.5)]",
  },
  {
    icon: Activity,
    visual: EventsVisual,
    eyebrow: "Scout for Observability",
    title: "Event Intelligence System",
    subtitle: "Prevent. Predict. Resolve.",
    text: "Transform millions of events into a dynamic Reliability Intelligence Index (RI²) that reduces alert noise, predicts incidents before they occur, identifies root cause in minutes, and quantifies business impact.",
    link: { label: "Explore Event Intelligence System", href: "/feature/eis" },
    chip: "from-teal-500 to-teal-800 shadow-[0_12px_34px_rgb(20_184_166/0.6)]",
    tone: "text-teal-300",
    button: "from-teal-600 to-cyan-600 hover:shadow-[0_12px_34px_rgb(20_184_166/0.6)]",
    shell: "border-teal-300/30 shadow-[0_40px_90px_rgb(0_0_0/0.5)]",
  },
];

export function ProductPillars() {
  return (
    <section aria-label="Scout products" className="mx-auto grid max-w-7xl gap-8 px-6 py-20 lg:grid-cols-2">
      {pillars.map((p, i) => (
        <Reveal key={p.title} delay={i * 0.15} className="h-full">
          <Tilt depth={5} className="h-full">
            <article className={cn("bg-ink/95 relative flex h-full flex-col rounded-3xl border", p.shell)}>
              <div className="overflow-hidden rounded-t-3xl border-b border-white/10">
                <p.visual />
              </div>
              <div className="relative flex flex-1 flex-col p-7 sm:p-9">
                {/* The icon overlaps the seam between the animation and the text. */}
                <span className={cn("absolute -top-8 right-7 grid size-16 place-items-center rounded-2xl border border-white/25 bg-linear-135 text-white sm:right-9", p.chip)}>
                  <p.icon aria-hidden className="size-8" />
                </span>
                <p className={cn("pr-20 text-xs font-bold tracking-widest uppercase", p.tone)}>{p.eyebrow}</p>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-2xl">{p.title}</h3>
                <p className="mt-3 text-lg font-semibold text-slate-200">{p.subtitle}</p>
                <p className="text-body mt-3 text-[15px] leading-relaxed">{p.text}</p>
                <div className="mt-auto pt-8">
                  <a
                    href={p.link.href}
                    className={cn("group/link inline-flex items-center gap-2 rounded-full bg-linear-135 px-6 py-3 text-[15px] font-semibold text-white transition duration-300 hover:-translate-y-0.5", p.button)}
                  >
                    {p.link.label}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>
            </article>
          </Tilt>
        </Reveal>
      ))}
    </section>
  );
}
