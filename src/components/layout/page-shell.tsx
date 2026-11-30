import { ScrollEffects } from "@/components/ui/scroll-effects";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

/** Shared frame for every page: skip link, navbar, main content and footer. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Without JavaScript, scroll-reveal content must still be visible. */}
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}[data-blinds]{display:none!important}`}</style>
      </noscript>
      <a href="#main-content" className="bg-accent text-ink sr-only z-[60] rounded-full px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <ScrollEffects />
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
