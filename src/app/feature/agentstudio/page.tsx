import type { Metadata } from "next";
import { BuildProblem } from "@/components/agent-studio/build-problem";
import { BuilderDemo } from "@/components/agent-studio/builder-demo";
import { ChaosToOrder } from "@/components/agent-studio/chaos-to-order";
import { Lifecycle } from "@/components/agent-studio/lifecycle";
import { StudioCta } from "@/components/agent-studio/studio-cta";
import { StudioHero } from "@/components/agent-studio/studio-hero";
import { StudioInsights, StudioProof } from "@/components/agent-studio/studio-stories";
import { TrustedAgents } from "@/components/agent-studio/trusted-agents";
import { TrustBadges } from "@/components/home/trust-badges";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Agent Studio Build & Govern AI Agents | Scout",
  description:
    "Agent Studio is Scout's low-code studio to design, deploy, and govern production-ready AI agents — no engineering required.",
};

export default function AgentStudioPage() {
  return (
    <PageShell>
      <StudioHero />
      <TrustBadges />
      <BuildProblem />
      <ChaosToOrder />
      <Lifecycle />
      <BuilderDemo />
      <TrustedAgents />
      <StudioInsights />
      <StudioProof />
      <StudioCta />
    </PageShell>
  );
}
