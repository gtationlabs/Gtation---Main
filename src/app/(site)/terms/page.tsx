import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/shared/LegalPage";

export const metadata: Metadata = {
  title: "Terms & conditions",
  description: "The terms that apply when you use the Gtation website and services.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage slug="terms" />;
}
