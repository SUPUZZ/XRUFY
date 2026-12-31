import type { MetadataRoute } from "next";
import { languageAlternates, localePath, locales } from "@/lib/localization";
import { translatedPaths } from "@/lib/translations";
import { getAllPosts } from "@/lib/blog";
import { getSiteUrl, SITE_CONTENT_UPDATED } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  const posts = getAllPosts();
  const postByRoute = new Map(posts.map((post) => [`/blog/${post.slug}/`, post]));
  // Every URL carries a lastmod: post dates for articles, the content refresh
  // date for static pages (localized copies included).
  const lastModifiedFor = (route: string) => {
    const post = postByRoute.get(route);
    return post ? post.lastModified ?? post.date : SITE_CONTENT_UPDATED;
  };

  const translated = locales.flatMap((locale) =>
    translatedPaths.map((path) => ({
      url: `${site}${localePath(locale, path)}`,
      lastModified: lastModifiedFor(path),
      alternates: { languages: languageAlternates(path) },
    })),
  );

  const englishOnly = posts
    .filter((post) => !translatedPaths.includes(`/blog/${post.slug}/`))
    .map((post) => ({
      url: `${site}/blog/${post.slug}/`,
      lastModified: post.lastModified ?? post.date,
      alternates: { languages: languageAlternates(`/blog/${post.slug}/`) },
    }));

  return [...translated, ...englishOnly];
}
