import Image from "next/image";
import { AnimatedLink } from "@/components/ui/animated-link";
import { footerColumns, socials } from "@/data/site";
import { NewsletterForm } from "./newsletter-form";

export function Footer() {
  return (
    <footer className="bg-footer border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div id="newsletter" className="glass grid scroll-mt-28 items-center gap-8 rounded-3xl p-7 sm:p-10 lg:grid-cols-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">Join our newsletter</h2>
            <p className="mt-3 text-[15px] text-white/60">
              Stay informed with our latest insights and updates plus industry trends. Subscribe to our newsletter today!
            </p>
          </div>
          <NewsletterForm />
        </div>

        <div className="mt-14 grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-[1.2fr_repeat(5,1fr)]">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Image src="/images/logo.webp" alt="Scout" width={121} height={40} />
          </div>
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.title}>
                    <AnimatedLink href={l.href} className="text-sm text-white/60">{l.title}</AnimatedLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-white/70">©2026 Scout. All rights reserved.</p>
            <p className="mt-1 text-[13px] text-white/45">2025 Scout-US66890549 Patent Pending</p>
            {/* Required by the licence of the free Skiper UI components. */}
            <p className="mt-1 text-[13px] text-white/45">
              Some interface components adapted from{" "}
              <AnimatedLink href="https://skiper-ui.com" external className="underline">Skiper UI</AnimatedLink>.
            </p>
          </div>
          <ul className="flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer" className="hover:border-accent grid size-10 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/8">
                  <Image src={`/images/social-${s.label.toLowerCase()}.svg`} alt="" width={18} height={18} className="size-4.5 object-contain" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
