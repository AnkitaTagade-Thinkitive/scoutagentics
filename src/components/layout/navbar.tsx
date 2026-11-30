"use client";

// Floating mega-menu navbar. The sliding hover highlight follows the style of Aceternity UI's
// "navbar-menu"; the markup is custom so it works with keyboard, touch and screen readers.
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DEMO_URL, LOGIN_URL, navMenus, type NavMenu } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pinned = useRef(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  const close = () => {
    pinned.current = false;
    setOpen(null);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const trigger = headerRef.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]');
      close();
      setMobileOpen(false);
      trigger?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current?.contains(e.target as Node)) return;
      close();
      setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      clearTimeout(closeTimer.current);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
      onPointerEnter={() => clearTimeout(closeTimer.current)}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") closeTimer.current = setTimeout(close, 180);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) close();
      }}
    >
      <nav
        aria-label="Main"
        className={cn(
          "relative mx-auto flex items-center justify-between gap-4 rounded-full border border-white/10 py-2.5 pr-3 pl-5 backdrop-blur-xl transition-[max-width,background-color,box-shadow] duration-500",
          // Width follows scroll only: resizing on menu open would move the trigger under the pointer.
          scrolled ? "max-w-5xl shadow-[0_10px_34px_rgb(2_12_18/0.5)]" : "max-w-7xl",
          scrolled || open ? "bg-navy-2/90" : "bg-navy-2/60",
        )}
      >
        <Link href="/" aria-label="Scout home" className="shrink-0">
          <Image src="/images/logo.webp" alt="Scout" width={109} height={36} loading="eager" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navMenus.map((menu) => (
            <li key={menu.label}>
              <button
                type="button"
                aria-expanded={open === menu.label}
                aria-controls={`menu-${menu.label}`}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse" || open === menu.label) return;
                  pinned.current = false;
                  setOpen(menu.label);
                }}
                onClick={() => {
                  if (open === menu.label && pinned.current) return close();
                  pinned.current = true;
                  setOpen(menu.label);
                }}
                className="text-soft relative flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[15px] hover:text-white"
              >
                {open === menu.label && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" />
                )}
                <span className="relative">{menu.label}</span>
                <ChevronDown aria-hidden className={cn("relative size-4 transition-transform", open === menu.label && "rotate-180")} />
              </button>
              <AnimatePresence>
                {open === menu.label && <MegaPanel menu={menu} onNavigate={close} />}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={LOGIN_URL} className="text-soft hidden px-3 py-2 text-[15px] hover:text-white sm:block">
            Login
          </a>
          <a href={DEMO_URL} className="from-sky-cta to-cyan-cta group hidden items-center gap-2 rounded-full bg-linear-135 px-5 py-2.5 text-sm font-semibold text-white sm:flex">
            Book a Demo
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="cursor-pointer rounded-full p-2.5 hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-menu" className="bg-navy-2/97 mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-7xl overflow-y-auto rounded-3xl border border-white/10 p-4 lg:hidden">
          {navMenus.map((menu) => (
            <details key={menu.label} name="mobile-nav" className="group border-b border-white/10">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-medium">
                {menu.label}
                <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="pb-3">
                {[...menu.items, ...menu.panel.links.map((l) => ({ title: l.label, href: l.href }))].map((item) => (
                  <li key={item.title}>
                    <a href={item.href} onClick={() => setMobileOpen(false)} className="text-soft block py-2 pl-3 text-[15px]">
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-3 text-center text-sm font-semibold">
            <a href={LOGIN_URL} className="rounded-full border border-white/20 py-3">Login</a>
            <a href={DEMO_URL} className="from-sky-cta to-cyan-cta rounded-full bg-linear-135 py-3">Book a Demo</a>
          </div>
        </div>
      )}
    </header>
  );
}

function MegaPanel({ menu, onNavigate }: { menu: NavMenu; onNavigate: () => void }) {
  return (
    <motion.div
      id={`menu-${menu.label}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-x-0 top-full hidden pt-3 lg:block"
    >
      <div className="bg-navy/97 grid max-h-[calc(100dvh-7rem)] grid-cols-[17rem_1fr] gap-4 overflow-y-auto rounded-3xl border border-white/12 p-4 shadow-[0_24px_60px_rgb(0_0_0/0.5)]">
        <div className="from-brand/35 to-brand/5 flex flex-col rounded-2xl bg-linear-160 p-5">
          <p className="text-lg font-semibold">{menu.panel.title}</p>
          <p className="text-soft mt-1.5 text-sm">{menu.panel.text}</p>
          {menu.panel.note && <p className="text-muted mt-2 text-xs">{menu.panel.note}</p>}
          {menu.panel.stats && (
            <dl className="mt-4 space-y-3">
              {menu.panel.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-muted text-xs">{s.label}</dt>
                  <dd className="text-accent text-xl font-bold">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <ul className="mt-auto space-y-2 pt-5">
            {menu.panel.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={onNavigate} className="text-accent hover:text-accent-soft flex items-center gap-1.5 text-sm font-medium">
                  {l.label} <ArrowRight aria-hidden className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="py-2">
          <p className="text-muted px-3 text-xs font-semibold tracking-widest uppercase">{menu.heading}</p>
          <ul className="mt-2 grid grid-cols-2 gap-1">
            {menu.items.map((item) => (
              <li key={item.title}>
                <a href={item.href} onClick={onNavigate} className="block h-full rounded-2xl p-3 transition-colors hover:bg-white/6">
                  <span className="block text-[15px] font-semibold">{item.title}</span>
                  {item.sub && <span className="text-accent mt-0.5 block text-xs">{item.sub}</span>}
                  <span className="text-muted mt-1 block text-[13px] leading-snug">{item.description}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
