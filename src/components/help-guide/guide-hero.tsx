// The Help Guides header: northern lights over a fine grid, with a quick jump to each guide.
import { ArrowDown } from "lucide-react";
import { gradientText } from "@/components/home/section-heading";
import { Aurora } from "@/components/ui/aurora";
import { helpGuides } from "@/data/help-guides";
import { DEMO_URL } from "@/data/site";
import { cn } from "@/lib/utils";

export function GuideHero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-12 text-center lg:pt-40">
      <div aria-hidden className="absolute inset-0 [mask-image:linear-gradient(#000_65%,transparent)]">
        <Aurora />
        <div className="absolute inset-0 [background-image:linear-gradient(rgb(115_253_255/0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(115_253_255/0.12)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_50%_35%,#000,transparent_72%)]" />
      </div>
      <div className="animate-rise relative mx-auto max-w-4xl">
        <h1 className={cn(gradientText,"pb-2 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.05] font-extrabold tracking-tight drop-shadow-[0_0_34px_rgb(34_211_238/0.4)]")}>Help Guides</h1>
        <p className="text-soft mt-4 text-lg sm:text-2xl">Learn how to use and customize your Scout account</p>
        <a href={DEMO_URL} className="from-sky-cta to-cyan-cta mt-8 inline-block rounded-full bg-gradient-to-r px-8 py-3.5 font-semibold shadow-[0_0_40px_rgb(14_165_233/0.6)] transition hover:-translate-y-0.5">
          Take a Product Tour
        </a>
      </div>

      <nav aria-label="Jump to a guide" className="relative mx-auto mt-12 max-w-5xl">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {helpGuides.map((g, i) => (
            <li key={g.id} className="animate-rise" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
              <a href={`#${g.id}`} className="glass group/jump flex h-full flex-col items-center gap-3 rounded-2xl p-5 backdrop-blur transition hover:-translate-y-1.5">
                <span className="grid size-14 place-items-center rounded-2xl text-slate-950 transition-transform duration-300 group-hover/jump:scale-110 group-hover/jump:-rotate-6" style={{ background: g.color, boxShadow: `0 0 32px ${g.color}88` }}>
                  <g.icon aria-hidden className="size-7" />
                </span>
                <span className="text-sm leading-snug font-bold sm:text-base">{g.title}</span>
                <ArrowDown aria-hidden className="text-muted size-4 transition-transform group-hover/jump:translate-y-1" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
