import { AiRisks } from "@/components/home/ai-risks";
import { CaseStudies } from "@/components/home/case-studies";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Insights } from "@/components/home/insights";
import { MissionControl } from "@/components/home/mission-control";
import { ProductPillars } from "@/components/home/product-pillars";
import { PromiseTheory } from "@/components/home/promise-theory";
import { TakeControl } from "@/components/home/take-control";
import { TrustBadges } from "@/components/home/trust-badges";
import { WhyScout } from "@/components/home/why-scout";
import { PageShell } from "@/components/layout/page-shell";

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <TrustBadges />
      <MissionControl />
      <WhyScout />
      <AiRisks />
      <PromiseTheory />
      <ProductPillars />
      <Insights />
      <CaseStudies />
      <Faq />
      <TakeControl />
    </PageShell>
  );
}
