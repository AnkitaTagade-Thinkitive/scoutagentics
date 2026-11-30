// The two-column contact layout, set on a living background: northern lights and a network
// that reaches towards the cursor.
import { gradientText } from "@/components/home/section-heading";
import { Aurora } from "@/components/ui/aurora";
import { ParticleNetwork } from "@/components/ui/particle-network";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { ContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form";

export function ContactStage() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24 lg:pt-40 lg:pb-32">
      {/* Both layers fade out towards the footer. */}
      <div aria-hidden className="absolute inset-0 [mask-image:linear-gradient(#000_70%,transparent)]">
        <Aurora />
        <ParticleNetwork className="opacity-70" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-2 shadow-[0_0_30px_rgb(34_211_238/0.25)] backdrop-blur">
            <span aria-hidden className="bg-accent-bright size-2 animate-pulse rounded-full shadow-[0_0_10px_#73fdff]" />
            <h1 className="text-sm font-semibold tracking-wide">Contact Scout for IT Monitoring Support</h1>
          </div>
          <p className="text-accent mt-8 flex items-center gap-3 text-xs font-bold tracking-[0.3em] uppercase">
            <span aria-hidden className="to-accent h-px w-10 bg-gradient-to-r from-transparent" />
            Contact us
          </p>
          <h2 className="mt-3 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.02] font-extrabold tracking-tight">
            Get In Touch <span className={cn(gradientText, "block pb-2 drop-shadow-[0_0_28px_rgb(34_211_238/0.45)]")}>With Us</span>
          </h2>
          <p className="text-soft mt-3 text-lg leading-relaxed">Have a question or concern? Let us know about it.</p>
          <ContactDetails />
        </Reveal>
        <Reveal delay={0.15}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
