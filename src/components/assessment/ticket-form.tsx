"use client";

// "Funded ticket" (custom): the request form is a giant ticket. When the details are valid
// the stub tears away and the prepared email is offered. Nothing is sent by the page.
import { ArrowRight, Check, Copy, Mail, Ticket } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SALES_EMAIL } from "@/data/contact";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Name = "firstname" | "company" | "email";
type Values = Record<Name, string>;

/** The same three required fields, names and placeholders as the live HubSpot form. */
const fields: { name: Name; label: string; type: string; autoComplete: string; placeholder: string; error: string; valid: (v: string) => boolean }[] = [
  { name: "firstname", label: "Full Name", type: "text", autoComplete: "name", placeholder: "Enter your full name", error: "Please enter your full name.", valid: (v) => v.trim().length > 0 },
  { name: "company", label: "Company name", type: "text", autoComplete: "organization", placeholder: "Enter your company name", error: "Please enter your company name.", valid: (v) => v.trim().length > 0 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@company.com", error: "Please enter a valid email address.", valid: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim()) },
];

const empty: Values = { firstname: "", company: "", email: "" };

export function TicketForm() {
  const [values, setValues] = useState<Values>(empty);
  const [error, setError] = useState<{ name: Name; text: string } | null>(null);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const reduceMotion = usePrefersReducedMotion();

  const message = `Hello Scout team,\n\nI would like to request the Agentic Transformation Assessment.\n\nFull name: ${values.firstname.trim()}\nCompany: ${values.company.trim()}\nEmail: ${values.email.trim()}\n`;
  const mailto = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(`Assessment request from ${values.company.trim()}`)}&body=${encodeURIComponent(message.replace(/\n/g, "\r\n"))}`;

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const bad = fields.find((f) => !f.valid(values[f.name]));
    if (bad) {
      setReady(false);
      setError({ name: bad.name, text: bad.error });
      (e.currentTarget.elements.namedItem(bad.name) as HTMLInputElement).focus();
      return;
    }
    setError(null);
    setCopied("idle");
    setReady(true);
  };

  return (
    <section id="assessment-form" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <div className="grid lg:grid-cols-[1.45fr_1fr]">
          <form noValidate onSubmit={submit} className="rounded-t-[2rem] border-2 border-amber-300/60 bg-[linear-gradient(150deg,#0b3547,#06161f_60%)] p-6 shadow-[0_0_80px_rgb(245_158_11/0.18)] sm:p-10 lg:rounded-l-[2rem] lg:rounded-r-none lg:border-r-0">
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-amber-300 uppercase">
              <Ticket aria-hidden className="size-4" /> Assessment request
            </p>
            <h2 className="mt-3 text-3xl sm:text-[2.75rem] font-extrabold tracking-tight">Get Started Today</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {fields.map((f) => {
                const wrong = error?.name === f.name;
                const ok = f.valid(values[f.name]);
                return (
                  <div key={f.name} className={cn(f.name === "email" && "sm:col-span-2")}>
                    <label htmlFor={`asm-${f.name}`} className="text-soft text-sm font-semibold">
                      {f.label} <span aria-hidden className="text-amber-300">*</span>
                    </label>
                    <div className="relative mt-2">
                      <input
                        id={`asm-${f.name}`}
                        name={f.name}
                        type={f.type}
                        autoComplete={f.autoComplete}
                        placeholder={f.placeholder}
                        required
                        aria-invalid={wrong || undefined}
                        aria-describedby={wrong ? "asm-error" : undefined}
                        value={values[f.name]}
                        onChange={(e) => {
                          setValues({ ...values, [f.name]: e.target.value });
                          setReady(false);
                          if (wrong) setError(null);
                        }}
                        className={cn(
                          "bg-ink/70 focus:border-accent h-14 w-full rounded-xl border pr-12 pl-4 text-base caret-white transition placeholder:text-white/35 focus:shadow-[0_0_0_3px_rgb(34_211_238/0.25),0_0_26px_rgb(34_211_238/0.3)] focus-visible:outline-hidden! autofill:[-webkit-text-fill-color:var(--color-frost)] autofill:[transition:background-color_0s_600000s]",
                          wrong ? "border-[#ff8a8a]" : ok ? "border-emerald-300/60" : "border-white/14",
                        )}
                      />
                      {ok && (
                        <span aria-hidden className="text-ink pointer-events-none absolute top-4 right-4 grid size-6 place-items-center rounded-full bg-emerald-300">
                          <Check className="size-4" strokeWidth={3} />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <p id="asm-error" role="alert" className="mt-3 text-sm text-[#ff9d9d] empty:hidden">{error?.text}</p>
            <button type="submit" className="from-sky-cta to-cyan-cta mt-7 flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r text-lg font-bold shadow-[0_10px_36px_rgb(14_165_233/0.55)] transition hover:-translate-y-0.5">
              Submit Assessment Request <ArrowRight aria-hidden className="size-5" />
            </button>
            <div aria-live="polite">
              {ready && (
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-2xl border border-emerald-300/50 bg-emerald-400/10 p-5">
                  <p className="text-lg font-bold">Your request email is ready</p>
                  <p className="text-body mt-1 text-sm">Not sent yet. Open it in your email app and press send.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={mailto} className="text-ink inline-flex items-center gap-2 rounded-lg bg-emerald-300 px-4 py-2.5 text-sm font-bold">
                      <Mail aria-hidden className="size-4" /> Open in your email app
                    </a>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(`To: ${SALES_EMAIL}\n\n${message}`);
                          setCopied("done");
                        } catch {
                          setCopied("failed");
                        }
                      }}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold hover:bg-white/10"
                    >
                      <Copy aria-hidden className="size-4" />
                      {copied === "done" ? "Message copied" : copied === "failed" ? "Could not copy" : "Copy the message"}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </form>

          {/* The stub: it tears away along the perforation once the request is ready. */}
          <motion.div
            initial={false}
            animate={ready && !reduceMotion ? { x: 14, y: 18, rotate: 4 } : { x: 0, y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 170, damping: 12 }}
            className="relative flex origin-bottom-left flex-col items-center justify-center overflow-hidden rounded-b-[2rem] border-t-4 border-dashed border-[#06161f] bg-[linear-gradient(150deg,#fcd34d,#f59e0b_45%,#c2610c)] p-8 text-center text-slate-950 shadow-[0_30px_80px_rgb(0_0_0/0.5)] lg:rounded-r-[2rem] lg:rounded-bl-none lg:border-t-0 lg:border-l-4"
          >
            <span aria-hidden className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.45),transparent)] motion-safe:animate-[asm-shine_4.5s_ease-in-out_infinite] motion-reduce:hidden" />
            <style>{`@keyframes asm-shine { 0%, 55% { left: -60% } 100% { left: 130% } }`}</style>
            <p className="relative text-xs font-extrabold tracking-[0.3em] uppercase">Agentic Transformation Assessment</p>
            <p className="relative mt-5 text-3xl leading-[1.05] font-black text-balance uppercase sm:text-[2.75rem]">Fully Funded by AWS!</p>
            <dl className="relative mt-8 grid w-full grid-cols-2 gap-3">
              {[["6", "weeks"], ["73", "capability domains"]].map(([n, label]) => (
                <div key={label} className="flex flex-col-reverse rounded-2xl border-2 border-slate-950/30 p-3">
                  <dt className="text-xs font-bold uppercase">{label}</dt>
                  <dd className="text-4xl font-black">{n}</dd>
                </div>
              ))}
            </dl>
            {/* Decorative barcode */}
            <span aria-hidden className="relative mt-7 block h-12 w-4/5 [background-image:repeating-linear-gradient(90deg,#020617_0_3px,transparent_3px_6px,#020617_6px_7px,transparent_7px_12px,#020617_12px_17px,transparent_17px_20px)]" />
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}
