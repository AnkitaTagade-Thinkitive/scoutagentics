import type { Metadata } from "next";
import { ContactStage } from "@/components/contact/contact-stage";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Contact Scout | IT Monitoring Support",
  description:
    "Contact the Scout team for product inquiries, support requests, or partnership opportunities. We are ready to help with your IT monitoring needs.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <ContactStage />
    </PageShell>
  );
}
