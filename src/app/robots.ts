import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/jsonld";

export default function robots(): MetadataRoute.Robots {
  // Keep preview/staging deployments out of search results.
  const isProduction =
    process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === "production";
  return {
    rules: isProduction
      ? [{ userAgent: "*", allow: "/", disallow: ["/search", "/styleguide", "/admin"] }]
      : [{ userAgent: "*", disallow: "/" }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
