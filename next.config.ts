import type { NextConfig } from "next";
import { redirects } from "./redirects";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy. Inline scripts are allowed because the site is statically rendered
 * (nonces would force every page to render on demand): Next's hydration data, JSON-LD and the
 * preloader flag are inline. Third parties: YouTube (video lightbox), Google Maps (contact
 * page), Cloudflare Turnstile (forms) and Vercel Analytics (same origin on Vercel).
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://challenges.cloudflare.com https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  "connect-src 'self' https://challenges.cloudflare.com https://vitals.vercel-insights.com https://va.vercel-scripts.com",
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://maps.google.com https://www.google.com https://challenges.cloudflare.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  // Put <title>/<meta> in <head> for every visitor, not only known bots (metadata here is cheap).
  htmlLimitedBots: /.*/,
  poweredByHeader: false,
  // Media uploads land in Supabase Storage; allow next/image to
  // optimise those public URLs.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co" }],
  },
  experimental: {
    // Media uploads travel through a Server Action; the default
    // 1 MB body limit rejects real photos before compression.
    serverActions: { bodySizeLimit: "25mb" },
  },
  // Files read with fs at request time must be traced into the server bundle.
  outputFileTracingIncludes: {
    "/**/opengraph-image*": ["./src/assets/og/**"],
    "/blog/**": ["./src/content/posts/**"],
    "/privacy": ["./src/content/legal/**"],
    "/terms": ["./src/content/legal/**"],
    "/search": ["./src/content/posts/**"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return redirects;
  },
};

export default nextConfig;
