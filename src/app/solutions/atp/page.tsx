import type { Metadata } from "next";
import { AtpCta } from "@/components/atp/atp-cta";
import { AtpHero } from "@/components/atp/atp-hero";
import { AtpInsights } from "@/components/atp/atp-library";
import { AtpProof } from "@/components/atp/atp-proof";
import { Discovery } from "@/components/atp/discovery";
import { DomainCore } from "@/components/atp/domain-core";
import { FlapBoard } from "@/components/atp/flap-board";
import { LaunchJourney } from "@/components/atp/launch-journey";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Agentic Transformation Platform (ATP) | Scout",
  description:
    "Scout's Agentic Transformation Platform helps you discover where AI creates the greatest impact and govern trusted AI agents with confidence.",
};

export default function AtpPage() {
  return (
    <PageShell>
      <AtpHero />
      <Discovery />
      <LaunchJourney />
      <FlapBoard />
      <DomainCore />
      <AtpInsights />
      <AtpProof />
      <AtpCta />
    </PageShell>
  );
}
