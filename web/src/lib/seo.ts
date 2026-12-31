/**
 * Canonical site URL for Open Graph, JSON-LD, and sitemap-style links.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://www.yourbrand.com).
 */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "https://www.xrufy.com";
}

export const SITE_NAME = "XRUFY";

/** Date of the latest content / metadata change (used for sitemap lastmod). */
export const SITE_CONTENT_UPDATED = "2026-12-31";

/** 1200×630 social share card stored locally (no dependency on the Amazon image CDN). */
export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "XRUFY interlocking building blocks for kids ages 3–8",
} as const;

/**
 * Google-style title: brand + primary keyword + age range, ≤ 60 chars so it is
 * not truncated in the SERP (the previous 75-char title was cut off).
 */
export const HOME_TITLE = "XRUFY Interlocking Building Blocks for Kids Ages 3–8";

/** Meta description: benefit + proof + CTA, ~150–158 chars. */
export const HOME_DESCRIPTION =
  "XRUFY interlocking farm building blocks for ages 3–8: three set sizes (52, 80 & 122 pieces) with storage box and manual. Shop the official set on Amazon.";

/** Kept short — Google ignores meta keywords; Bing treats them as a weak signal at best. */
export const SEO_KEYWORDS = [
  "XRUFY",
  "interlocking building blocks",
  "building blocks for kids",
  "construction toys for kids",
  "STEAM toys preschool",
  "educational toys ages 3-8",
  "open-ended play toys",
  "fine motor skills toys",
] as const;
