import type { Metadata } from "next";
import { AlertStorm } from "@/components/eis/alert-storm";
import { Capabilities } from "@/components/eis/capabilities";
import { EisHero } from "@/components/eis/eis-hero";
import { EisInsights, EisProof } from "@/components/eis/eis-stories";
import { Hive } from "@/components/eis/hive";
import { HowItWorks } from "@/components/eis/how-it-works";
import { Industries } from "@/components/eis/industries";
import { Outcomes } from "@/components/eis/outcomes";
import { Testimonials } from "@/components/eis/testimonials";
import { TransformBand } from "@/components/eis/transform-band";
import { WhatIs } from "@/components/eis/what-is";
import { Faq } from "@/components/home/faq";
import { PageShell } from "@/components/layout/page-shell";
import { eisFaqs } from "@/data/eis-faqs";

export const metadata: Metadata = {
  title: "Event Intelligence Platform | Scout",
  description:
    "Turn every event into actionable intelligence. Event Intelligence System correlates, analyzes, and prioritizes millions of infrastructure events in real time.",
};

export default function EventIntelligencePage() {
  return (
    <PageShell>
      <EisHero />
      <WhatIs />
      <AlertStorm />
      <Hive />
      <TransformBand />
      <HowItWorks />
      <Capabilities />
      <Outcomes />
      <Industries />
      <Testimonials />
      <EisInsights />
      <EisProof />
      <Faq items={eisFaqs} description="Get answers to common questions about Scout and our network monitoring platform." />
    </PageShell>
  );
}
