"use client";

// The enquiry form: a glowing dark card with light travelling round its edge. After validation
// it offers the prepared email.
import { ArrowRight, Check, Copy, Mail, Phone, Send, UserRound, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SALES_EMAIL } from "@/data/contact";
import { cn } from "@/lib/utils";

type Name = "firstname" | "mobilephone" | "email";
type Values = Record<Name, string>;

/** The same three required fields, with the same names, as the live HubSpot form. */
const fields: { name: Name; label: string; type: string; autoComplete: string; placeholder: string; error: string; valid: (v: string) => boolean }[] = [
  { name: "firstname", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name", error: "Please enter your name.", valid: (v) => v.trim().length > 0 },
  {
    name: "mobilephone", label: "Phone", type: "tel", autoComplete: "tel", placeholder: "Your phone number", error: "Please enter a phone number with 7 to 20 digits.",
    valid: (v) => /^[\d\s()+.\-]+$/.test(v.trim()) && v.replace(/\D/g, "").length >= 7 && v.replace(/\D/g, "").length <= 20,
  },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@company.com", error: "Please enter a valid email address.", valid: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim()) },
];

const empty: Values = { firstname: "", mobilephone: "", email: "" };

const icons: Record<Name, LucideIcon> = { firstname: UserRound, mobilephone: Phone, email: Mail };

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [error, setError] = useState<{ name: Name; text: string } | null>(null);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");

  const done = fields.filter((f) => f.valid(values[f.name])).length;
  const message = `Hello Scout team,\n\nI would like to see Scout in action.\n\nName: ${values.firstname.trim()}\nPhone: ${values.mobilephone.trim()}\nEmail: ${values.email.trim()}\n`;
  const mailto = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(`Demo request from ${values.firstname.trim()}`)}&body=${encodeURIComponent(message.replace(/\n/g, "\r\n"))}`;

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
    <div id="contact-form" className="relative scroll-mt-28">
      {/* A soft coloured halo that breathes behind the card. */}
      <div aria-hidden className="absolute -inset-3 rounded-[2.5rem] bg-[linear-gradient(135deg,#0ea5e9,#22d3ee_35%,#0c6983_65%,#2dd4bf)] opacity-35 blur-2xl motion-safe:animate-pulse [animation-duration:5s]" />
      <div className="beam-border relative rounded-[2rem] border border-cyan-300/30 bg-[linear-gradient(160deg,rgb(12_58_76/0.96),rgb(6_24_35/0.97)_55%)] p-6 shadow-[0_40px_100px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.12)] sm:p-10">
        <form noValidate onSubmit={submit}>
          <span aria-hidden className="from-sky-cta to-cyan-cta grid size-14 place-items-center rounded-2xl bg-gradient-to-br shadow-[0_0_36px_rgb(34_211_238/0.65)]">
            <Send className="animate-float size-6" />
          </span>
          <h2 className="mt-5 text-2xl sm:text-3xl leading-tight font-extrabold tracking-tight">
            Ready to See It <span className="from-accent-bright to-sky-cta bg-gradient-to-r bg-clip-text text-transparent">in Action ?</span>
          </h2>
          {/* Fills as each answer becomes valid. */}
          <div aria-hidden className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div className="from-sky-cta to-accent-bright h-full origin-left rounded-full bg-gradient-to-r shadow-[0_0_14px_#22d3ee]" initial={false} animate={{ scaleX: done / fields.length }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
          </div>

          <div className="mt-7 space-y-5">
            {fields.map((f) => {
              const wrong = error?.name === f.name;
              const ok = f.valid(values[f.name]);
              const Icon = icons[f.name];
              return (
                <div key={f.name}>
                  <label htmlFor={`contact-${f.name}`} className="text-soft text-sm font-medium">
                    {f.label} <span aria-hidden className="text-accent">*</span>
                  </label>
                  <div className="relative mt-2">
                    <input
                      id={`contact-${f.name}`}
                      name={f.name}
                      type={f.type}
                      autoComplete={f.autoComplete}
                      placeholder={f.placeholder}
                      required
                      aria-invalid={wrong || undefined}
                      aria-describedby={wrong ? "contact-error" : undefined}
                      value={values[f.name]}
                      onChange={(e) => {
                        setValues({ ...values, [f.name]: e.target.value });
                        setReady(false);
                        if (wrong) setError(null);
                      }}
                      className={cn(
                        "peer bg-ink/70 focus:border-accent h-14 w-full rounded-xl border pr-12 pl-12 text-base caret-white transition placeholder:text-white/35 focus:shadow-[0_0_0_3px_rgb(34_211_238/0.25),0_0_28px_rgb(34_211_238/0.35)] focus-visible:outline-hidden! autofill:[-webkit-text-fill-color:var(--color-frost)] autofill:[transition:background-color_0s_600000s]",
                        wrong ? "border-[#ff8a8a]" : ok ? "border-emerald-300/60" : "border-white/14 hover:border-cyan-300/45",
                      )}
                    />
                    <Icon aria-hidden className="text-muted peer-focus:text-accent-bright pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 transition-colors" />
                    {ok && (
                      <motion.span aria-hidden initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} className="text-ink pointer-events-none absolute top-4 right-4 grid size-6 place-items-center rounded-full bg-emerald-300 shadow-[0_0_16px_rgb(110_231_183/0.7)]">
                        <Check className="size-4" strokeWidth={3} />
                      </motion.span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <p id="contact-error" role="alert" className="mt-3 text-sm text-[#ff9d9d] empty:hidden">
            {error?.text}
          </p>
          <button type="submit" className="group/send from-sky-cta to-cyan-cta relative mt-7 flex h-14 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r text-lg font-bold text-white shadow-[0_10px_40px_rgb(14_165_233/0.6)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_50px_rgb(34_211_238/0.8)]">
            <span aria-hidden className="absolute inset-0 -translate-x-full bg-[linear-gradient(105deg,transparent_35%,rgb(255_255_255/0.38)_50%,transparent_65%)] transition-transform duration-700 group-hover/send:translate-x-full motion-reduce:hidden" />
            Get Started Now <ArrowRight aria-hidden className="size-5 transition-transform group-hover/send:translate-x-1.5" />
          </button>
        </form>

        {/* Announced to screen readers when it appears. */}
        <div aria-live="polite">
          {ready && (
            <motion.div initial={{ opacity: 0, scale: 0.92, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 200, damping: 18 }} className="mt-6 rounded-2xl border border-emerald-300/50 bg-emerald-400/10 p-5 shadow-[0_0_36px_rgb(110_231_183/0.25)]">
              <p className="font-semibold">Your email is ready</p>
              <p className="text-body mt-1 text-sm">Not sent yet. Open it in your email app and press send.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={mailto} className="text-ink bg-accent hover:bg-accent-bright inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors">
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold hover:bg-white/8"
                >
                  <Copy aria-hidden className="size-4" />
                  {copied === "done" ? "Message copied" : copied === "failed" ? "Could not copy" : "Copy the message"}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
