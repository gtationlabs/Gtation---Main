import type { Metadata } from "next";
import type { ReactNode } from "react";

// The whole admin area (login included) stays out of search engines.
export const metadata: Metadata = {
  title: "GTATION Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
