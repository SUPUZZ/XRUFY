import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LocalizedSite, localizedMetadata } from "@/components/LocalizedSite";
import { RedirectPage } from "@/components/RedirectPage";
import {
  isLocale,
  legacyBlogSlugRedirects,
  legacyTranslatedPaths,
  localePath,
  translatedPaths,
  type Locale,
} from "@/lib/localization";
import { getSiteUrl } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; path?: string[] }> };
type TranslatedLocale = Exclude<Locale, "en">;
type Resolved = { locale: TranslatedLocale; path: string; redirectTo: string | null };

export const dynamicParams = false;
export function generateStaticParams() {
  return [...translatedPaths, ...legacyTranslatedPaths].map(route => ({ path: route.split("/").filter(Boolean) }));
}

async function resolve(params: Props["params"]): Promise<Resolved> {
  const { locale, path = [] } = await params;
  const route = `/${path.join("/")}${path.length ? "/" : ""}`;
  if (!isLocale(locale) || locale === "en") notFound();
  // Retired blog slugs still render a static redirect to the current article.
  const movedSlug = path[0] === "blog" && path.length === 2 ? legacyBlogSlugRedirects[path[1]] : undefined;
  if (movedSlug) return { locale, path: route, redirectTo: localePath(locale, `/blog/${movedSlug}/`) };
  if (!translatedPaths.includes(route)) notFound();
  return { locale, path: route, redirectTo: null };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await resolve(params);
  if (result.redirectTo) {
    return {
      title: "Page moved",
      robots: { index: false, follow: true },
      alternates: { canonical: `${getSiteUrl()}${result.redirectTo}` },
    };
  }
  return localizedMetadata(result.locale, result.path);
}

export default async function Page({ params }: Props) {
  const result = await resolve(params);
  if (result.redirectTo) return <RedirectPage href={result.redirectTo} />;
  return <LocalizedSite locale={result.locale} path={result.path} />;
}
