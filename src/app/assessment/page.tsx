import type { Metadata } from "next";
import { AssessmentHero } from "@/components/assessment/assessment-hero";
import { AssessmentInsights, AssessmentProof } from "@/components/assessment/assessment-stories";
import { AwsStack } from "@/components/assessment/aws-stack";
import { BeyondChatbots } from "@/components/assessment/beyond-chatbots";
import { DomainScan } from "@/components/assessment/domain-scan";
import { TicketForm } from "@/components/assessment/ticket-form";
import { WhyAssess } from "@/components/assessment/why-assess";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Agentic Transformation Assessment | Scout",
  description: "Get a full enterprise assessment of how your business can evolve into an agentic future in 6 weeks. Fully Funded by AWS!",
};

export default function AssessmentPage() {
  return (
    <PageShell>
      <AssessmentHero />
      <BeyondChatbots />
      <DomainScan />
      <AwsStack />
      <TicketForm />
      <WhyAssess />
      <AssessmentInsights />
      <AssessmentProof />
    </PageShell>
  );
}
