import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { bodyFont, headingFont } from "@/lib/fonts";
import { validateContent } from "@/lib/validate-content";
import { site } from "@/content/site";
import "@/styles/globals.css";

validateContent();

const defaultTitle = `${site.name} | Digital Marketing Agency in Dhaka`;
const xHandle = site.socials
  .find((s) => s.network === "x")
  ?.href.split("/")
  .pop();

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  description: site.shortDescription,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_BD",
    title: defaultTitle,
    description: site.shortDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.shortDescription,
    ...(xHandle ? { site: `@${xHandle}`, creator: `@${xHandle}` } : {}),
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0B0F0D",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${headingFont.variable} ${bodyFont.variable}`}
    >
      <body>
        {children}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
