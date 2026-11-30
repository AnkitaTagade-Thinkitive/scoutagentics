import type { Metadata } from "next";
import { Faq } from "@/components/home/faq";
import { PageShell } from "@/components/layout/page-shell";
import { RpiCalculator } from "@/components/rpi/calculator";
import { HowRpi } from "@/components/rpi/how-rpi";
import { RpiHero } from "@/components/rpi/rpi-hero";
import { RpiInsights, RpiProof } from "@/components/rpi/rpi-stories";
import { WhatIsRpi } from "@/components/rpi/what-is-rpi";
import { rpiFaqs } from "@/data/rpi-faqs";

export const metadata: Metadata = {
  title: "Reliability Intelligence Index (RI²) | Scout Agentics",
  description:
    "Explore Scout's Reliability Intelligence Index (RI²), a unified reliability score that measures infrastructure health, tracks performance, and helps teams identify potential issues.",
};

export default function ReliabilityIndexPage() {
  return (
    <PageShell>
      <RpiHero />
      <WhatIsRpi />
      <HowRpi />
      <RpiCalculator />
      <RpiInsights />
      <RpiProof />
      <Faq items={rpiFaqs} description="Get answers to common questions about Scout and our network monitoring platform." />
    </PageShell>
  );
}
