import type { Metadata } from "next";
import { CareMap } from "@/components/healthcare/care-map";
import { ChartClipboard } from "@/components/healthcare/chart-clipboard";
import { HcCta } from "@/components/healthcare/hc-cta";
import { HcHero } from "@/components/healthcare/hc-hero";
import { HcInsights, HcProof } from "@/components/healthcare/hc-stories";
import { SignOff } from "@/components/healthcare/sign-off";
import { AwsAlignment, IntegrityQuestion } from "@/components/healthcare/trust-sections";
import { Faq } from "@/components/home/faq";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Healthcare AI Agents Built for Human Oversight | Scout",
  description:
    "Explore Scout healthcare AI agents for SOAP note drafting, clinical data queries, wound documentation, and denial management—with human oversight.",
};

export default function HealthcarePage() {
  return (
    <PageShell>
      <HcHero />
      <ChartClipboard />
      <SignOff />
      <IntegrityQuestion />
      <AwsAlignment />
      <CareMap />
      {/* The live page repeats the home page FAQ here, word for word. */}
      <Faq />
      <HcInsights />
      <HcProof />
      <HcCta />
    </PageShell>
  );
}
