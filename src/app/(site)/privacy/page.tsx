import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/shared/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Gtation collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <LegalPage slug="privacy" />;
}
