import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { MotionProvider } from "@/components/ui/motion-provider";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Governing AI Agents | Governance & Observability",
  description:
    "Scout is a governed AI platform that helps organizations confidently build, deploy, and command AI agents from a centralized Mission Control.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="font-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
