"use client";

// Switchable industry stage (custom).
import { ArrowRight, Building2, Check, HeartPulse, PiggyBank, Rocket, ServerCog, ShoppingCart, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { gradientText, SectionHeading } from "@/components/home/section-heading";
import { live } from "@/data/site";
import { cn } from "@/lib/utils";

const industries: { stat: string; title: string; text: string; points: string[]; href: string; icon: LucideIcon; glow: string }[] = [
  { stat: "500+ MSPs", title: "Managed Service Providers", icon: ServerCog, glow: "rgb(34 211 238 / 0.42)", href: live("/Solutions/ServiceProviderSolution.html"), text: "Deliver exceptional service with multi-tenant monitoring, automated SLA reporting, and white-label capabilities.", points: ["Multi-tenant dashboards", "Automated SLA reports", "White-label branding"] },
  { stat: "99.99% uptime", title: "Retail & E-Commerce", icon: ShoppingCart, glow: "rgb(14 165 233 / 0.45)", href: live("/Solutions/RetailandE-commerce.html"), text: "Protect revenue during peak seasons by monitoring POS systems, payment gateways, and transaction flows.", points: ["Zero-downtime deployments", "Real-time POS monitoring", "Payment gateway alerts"] },
  { stat: "100% compliant", title: "Healthcare & Life Sciences", icon: HeartPulse, glow: "rgb(45 212 191 / 0.45)", href: live("/Solutions/HealthcareandLifeSciences.html"), text: "HIPAA-compliant monitoring for patient care systems, prioritizing security and reliability.", points: ["HIPAA-ready monitoring", "Critical system alerts", "Audit trail reporting"] },
  { stat: "40% cost savings", title: "FinOps & Cost Optimization", icon: PiggyBank, glow: "rgb(129 140 248 / 0.45)", href: live("/Solutions/FinOpsAndCostOptimization.html"), text: "Cut cloud costs by identifying waste, optimizing resources, and forecasting spend.", points: ["Real-time cost tracking", "Resource rightsizing", "Predictive budgeting"] },
];

const more: { title: string; text: string; href: string; icon: LucideIcon }[] = [
  // The live site's "Enterprise Solutions" button links back to this same page.
  { title: "Enterprise Solutions", icon: Building2, href: "/feature/eis", text: "Scale monitoring across global infrastructure with enterprise-grade security, compliance, and dedicated support." },
  { title: "Startups & Scale-ups", icon: Rocket, href: live("/Solutions/ForStartupsusecase.html"), text: "Deploy in minutes, not months. Get production-ready monitoring that scales as you grow—without breaking the bank." },
];

export function Industries() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Industry Solutions" title="Monitoring Solutions Built for" accent="Your Industry" description="Scout adapts to your industry's critical requirements—from protecting patient data in healthcare to maximizing uptime during Black Friday, or managing client SLAs for MSPs." />

      <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {industries.map((x, i) => (
          <button key={x.title} type="button" aria-pressed={active === i} onClick={() => setActive(i)} className={cn("relative flex cursor-pointer flex-col items-center gap-3 rounded-2xl border px-3 py-5 text-center font-bold transition-all duration-300", active === i ? "border-accent-bright bg-brand/40 -translate-y-1 shadow-[0_0_40px_rgb(34_211_238/0.4)]" : "bg-navy-2/75 text-soft border-white/10 hover:border-white/40")}>
            <x.icon aria-hidden className={cn("size-8", active === i ? "text-accent-bright" : "text-accent/70")} />
            <span className="text-sm leading-tight sm:text-base">{x.title}</span>
          </button>
        ))}
      </div>

      <div className="beam-border bg-ink/92 relative mt-5 grid overflow-hidden rounded-[2rem] border border-white/12 shadow-[0_40px_100px_rgb(0_0_0/0.55)]">
        <AnimatePresence initial={false}>
          <motion.div key={current.title} aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(circle at 18% 50%, ${current.glow}, transparent 62%)` }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} />
        </AnimatePresence>
        {/* All four panels share one space, so the stage keeps the same height. */}
        {industries.map((x, i) => (
          <article key={x.title} className={cn("relative grid items-center gap-10 p-8 [grid-area:1/1] sm:p-14 lg:grid-cols-2", active === i ? "visible" : "invisible")}>
            <div className={cn("relative text-center transition-all duration-700", active === i ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0")}>
              <x.icon aria-hidden strokeWidth={0.6} className="text-accent/20 absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 max-sm:size-52" />
              <p className={`${gradientText} relative text-5xl leading-tight font-black tracking-tighter text-balance sm:text-7xl`}>{x.stat}</p>
            </div>
            <div className={cn("transition-all delay-100 duration-700", active === i ? "translate-x-0 opacity-100" : "translate-x-16 opacity-0")}>
              <h3 className="text-2xl font-extrabold tracking-tight">{x.title}</h3>
              <p className="text-soft mt-4 text-lg leading-relaxed">{x.text}</p>
              <ul className="mt-6 space-y-3">
                {x.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 font-semibold">
                    <span className="bg-accent text-ink grid size-6 place-items-center rounded-full"><Check aria-hidden className="size-4" strokeWidth={3} /></span>
                    {point}
                  </li>
                ))}
              </ul>
              <a href={x.href} className="bg-brand hover:bg-brand-dark group mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 font-semibold">
                Learn More <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {more.map((m) => (
          <li key={m.title} className="beam-border bg-navy-2/80 relative overflow-hidden rounded-3xl border border-white/12 p-8">
            <m.icon aria-hidden strokeWidth={0.7} className="text-accent/15 absolute -right-6 -bottom-8 size-48" />
            <h3 className="relative text-xl font-extrabold">{m.title}</h3>
            <p className="text-body relative mt-3 max-w-md leading-relaxed">{m.text}</p>
            <a href={m.href} className="text-accent hover:text-accent-bright group relative mt-6 inline-flex items-center gap-2 font-semibold">
              Explore Solutions <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
