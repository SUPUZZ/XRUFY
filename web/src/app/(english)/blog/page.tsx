import { languageAlternates } from "@/lib/localization";
import type { Metadata } from "next";
import { BlogIndexClient } from "@/components/BlogIndexClient";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { getAllPosts } from "@/lib/blog";
import { getSiteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/", languages: languageAlternates("/blog/") },
  title: { absolute: "Building Blocks & STEAM Play Ideas | XRUFY Journal" },
  description:
    "Play ideas, fine-motor activities and buying guides for building blocks — practical articles for parents of kids ages 3–8 from the XRUFY team.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const site = getSiteUrl();
  const forClient = posts.map(({ slug, title, date, description, cover, coverAlt }) => ({
    slug,
    title,
    date,
    description,
    cover,
    coverAlt,
  }));

  // CollectionPage + ItemList so search engines understand this is a blog index
  // and can see every article URL in the static HTML.
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${site}/blog/#webpage`,
    url: `${site}/blog/`,
    name: "Building Blocks & STEAM Play Ideas | XRUFY Journal",
    description:
      "Play ideas, fine-motor activities and buying guides for building blocks — practical articles for parents of kids ages 3–8.",
    inLanguage: "en-US",
    isPartOf: { "@id": `${site}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${site}/blog/${post.slug}/`,
        name: post.title,
      })),
    },
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Journal", href: "/blog/" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main className="flex-1">
        <section className="border-b border-stone-200 bg-white px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e85d04]">XRUFY Journal</p>
            <h1 className="mt-3 font-[family-name:var(--font-outfit)] text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
              Building blocks, play ideas &amp; STEAM guides
            </h1>
            <p className="mt-4 text-lg text-stone-600">
              Practical notes for parents of builders ages 3–8: play prompts, fine-motor practice and
              gift guides you can read while the kettle boils.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
          <BlogIndexClient posts={forClient} />
        </section>
      </main>
      <Footer />
    </>
  );
}
