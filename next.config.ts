import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Static pages + a strict CSP without nonces (keeps every page static and fast).
// Vercel Analytics and Speed Insights load from the same origin (/_vercel/...).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://cdn.sanity.io",
  "font-src 'self'",
  "connect-src 'self' https://vitals.vercel-insights.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

// The CMS at /studio talks to Sanity's API and needs a looser policy. It is behind a Sanity login.
const studioCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.sanity-cdn.com https://*.sanity.io",
  "style-src 'self' 'unsafe-inline' https://*.sanity.io https://*.sanity-cdn.com",
  "img-src 'self' blob: data: https:",
  "font-src 'self' data: https://*.sanity.io https://*.sanity-cdn.com",
  "connect-src 'self' https://*.sanity.io wss://*.sanity.io https://*.sanity-cdn.com https://*.sanity.network wss://*.sanity.network",
  "frame-src 'self' https://*.sanity.io",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "worker-src 'self' blob:",
].join("; ");

const baseHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Fonts used to draw share images at /og.
  outputFileTracingIncludes: { "/og": ["./src/app/og/*.ttf"] },
  images: { remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] },
  // Put the CSS inside each page: one less network round trip before the first paint on mobile.
  experimental: { inlineCss: true },
  reactStrictMode: true,
  async headers() {
    return [
      { source: "/((?!studio).*)", headers: securityHeaders },
      // Only the empty, opt-in analytics document can load the Google tag.
      {
        source: "/analytics-frame.html",
        headers: [
          { key: "Content-Security-Policy", value: [
            "default-src 'none'",
            "script-src 'self' https://www.googletagmanager.com",
            "connect-src https://www.google-analytics.com https://region1.google-analytics.com",
            "img-src https://www.google-analytics.com https://region1.google-analytics.com",
            "frame-ancestors 'self'",
            "base-uri 'none'",
          ].join("; ") },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
      { source: "/studio/:path*", headers: [...baseHeaders, { key: "Content-Security-Policy", value: studioCsp }, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/studio", headers: [...baseHeaders, { key: "Content-Security-Policy", value: studioCsp }, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/fonts/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/(og.jpg|icon-192.png|icon-512.png|favicon.ico|icon.svg|apple-icon.png)", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/services/seo", destination: "/services/seo-ai-search", permanent: true },
      { source: "/agencies", destination: "/white-label", permanent: true },
      { source: "/audit", destination: "/free-audit", permanent: true },
      // Short address for posters and ads (query strings like ?ref=... are kept).
      { source: "/quote", destination: "/contact", permanent: false },
    ];
  },
};

export default nextConfig;
