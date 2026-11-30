"use client";

import { Lock, Send } from "lucide-react";
import { useState } from "react";
import { DEMO_URL } from "@/data/site";
import { cn } from "@/lib/utils";

const fields = [
  { name: "firstname", label: "Full Name", placeholder: "Full Name*", type: "text", autoComplete: "name" },
  { name: "email", label: "Work Email", placeholder: "Work Email*", type: "email", autoComplete: "email" },
  { name: "company", label: "Company Name", placeholder: "Company Name", type: "text", autoComplete: "organization" },
  { name: "jobtitle", label: "Job Role", placeholder: "Job Role", type: "text", autoComplete: "organization-title" },
];

/**
 * Validates like the live form but sends nothing: the live site posts to HubSpot, which is
 * deliberately not connected here. The message says so and offers the live contact page.
 */
export function DemoForm() {
  const [status, setStatus] = useState<{ error: boolean; text: string } | null>(null);

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const get = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
        const fail = (name: string, text: string) => {
          setStatus({ error: true, text });
          get(name).focus();
        };
        if (!get("firstname").value.trim()) return fail("firstname", "Please enter your full name.");
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(get("email").value.trim())) return fail("email", "Please enter a valid work email.");
        setStatus({ error: false, text: "This form isn’t connected yet, so nothing was sent." });
      }}
      className="beam-border bg-ink/92 relative rounded-[2rem] border border-white/15 p-7 shadow-[0_50px_110px_rgb(0_0_0/0.65),0_0_80px_rgb(34_211_238/0.28)] sm:p-9"
    >
      <h3 className="text-xl font-extrabold">Request a Demo</h3>
      <p className="text-body mt-1">See the Promise Engine in action.</p>
      <div className="mt-6 space-y-3">
        {fields.map((f) => (
          <label key={f.name} className="block">
            <span className="sr-only">{f.label}</span>
            <input
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              className="w-full rounded-xl border border-white/14 bg-white/6 px-4 py-3 text-[15px] caret-white transition-shadow placeholder:text-white/45 focus:border-accent focus:shadow-[0_0_0_3px_rgb(34_211_238/0.25),0_0_24px_rgb(34_211_238/0.35)] focus-visible:outline-hidden! autofill:[-webkit-text-fill-color:var(--color-frost)] autofill:[transition:background-color_0s_600000s]"
            />
          </label>
        ))}
      </div>
      <button type="submit" className="from-sky-cta to-cyan-cta mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-135 py-3.5 font-bold text-white shadow-[0_8px_30px_rgb(14_165_233/0.45)] transition hover:-translate-y-0.5">
        Submit <Send aria-hidden className="size-4" />
      </button>
      <p role="status" className={cn("mt-3 min-h-10 text-center text-sm", status?.error ? "text-[#ff8a8a]" : "text-accent-bright")}>
        {status?.text}
        {status && !status.error && (
          <>
            {" "}
            <a href={DEMO_URL} className="font-bold underline">Use the contact page</a>
          </>
        )}
      </p>
      <p className="text-muted flex items-center justify-center gap-2 text-xs">
        <Lock aria-hidden className="size-3.5" /> Your data is secure. No spam guarantees.
      </p>
    </form>
  );
}
