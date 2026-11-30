"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Validates input only. No backend is connected yet (the live site uses HubSpot),
 * so the message says plainly that nothing was sent.
 */
export function NewsletterForm() {
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const email = form.elements.namedItem("email") as HTMLInputElement;
        const consent = form.elements.namedItem("consent") as HTMLInputElement;
        if (!email.value || !email.checkValidity()) {
          setMessage({ text: "Please enter a valid email address.", error: true });
          email.focus();
        } else if (!consent.checked) {
          setMessage({ text: "Please tick the consent box to continue.", error: true });
          consent.focus();
        } else {
          setMessage({ text: "Newsletter sign-up isn’t connected yet, so nothing was sent.", error: false });
        }
      }}
    >
      {/* The whole pill is the focus highlight, so the input needs no outline of its own. */}
      <div className="focus-within:border-accent flex flex-col gap-2 rounded-3xl border border-white/12 bg-white/6 p-2 transition-shadow focus-within:shadow-[0_0_0_3px_rgb(34_211_238/0.25),0_0_28px_rgb(34_211_238/0.35)] sm:flex-row sm:rounded-full">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          // "!" is needed to beat the site-wide focus ring. The autofill classes delay the
          // browser's own fill almost forever and keep the text light.
          className="min-w-0 flex-1 rounded-full bg-transparent px-4 py-2 text-[15px] caret-white placeholder:text-white/45 focus-visible:outline-hidden! autofill:[-webkit-text-fill-color:var(--color-frost)] autofill:[transition:background-color_0s_600000s]"
        />
        <button type="submit" className="from-accent-bright cursor-pointer rounded-full bg-linear-to-b to-[#00b1dd] px-7 py-2.5 text-[15px] font-semibold text-[#06283d]">
          Subscribe
        </button>
      </div>
      <label className="mt-3 flex items-start gap-2.5 text-[13px] text-white/60">
        <input type="checkbox" name="consent" className="accent-accent mt-0.5" />
        <span>I agree to receive other communications from scout. <span className="text-accent">*</span></span>
      </label>
      <p role="status" className={cn("mt-2 min-h-5 text-[13px]", message?.error ? "text-[#ff8a8a]" : "text-accent-bright")}>
        {message?.text}
      </p>
    </form>
  );
}
