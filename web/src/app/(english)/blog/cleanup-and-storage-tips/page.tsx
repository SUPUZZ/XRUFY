import type { Metadata } from "next";
import { RedirectPage } from "@/components/RedirectPage";
import { getSiteUrl } from "@/lib/seo";

/**
 * Retired URL: the fine-motor article used to live at
 * /blog/cleanup-and-storage-tips/ (a slug that did not match its title or
 * content). Kept as a static redirect so old links and indexed URLs keep working.
 */
const target = "/blog/fine-motor-skills-building-blocks/";

export const metadata: Metadata = {
  title: { absolute: "Page moved | XRUFY" },
  description: "This article has moved to a new address.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${getSiteUrl()}${target}` },
};

export default function MovedFineMotorArticlePage() {
  return <RedirectPage href={target} />;
}
