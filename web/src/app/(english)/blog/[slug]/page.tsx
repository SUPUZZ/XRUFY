import { languageAlternates } from "@/lib/localization";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogMarkdown } from "@/components/BlogMarkdown";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BlogJsonLd } from "@/components/seo/BlogJsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { AMAZON_PRODUCT_URL } from "@/lib/constants";
import { getSiteUrl } from "@/lib/seo";
import { getAllPostSlugs, getAllPosts, getPostBySlug } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Not found" };
  const postUrl = `${getSiteUrl()}/blog/${slug}/`;
  const images = post.meta.cover
    ? [{ url: post.meta.cover, alt: post.meta.coverAlt ?? post.meta.title }]
    : undefined;
  return {
    title: post.meta.title,
    description: post.meta.description,
    keywords: post.meta.keywords,
    alternates: { canonical: postUrl, languages: languageAlternates(`/blog/${slug}/`) },
    openGraph: {
      type: "article",
      url: postUrl,
      siteName: "XRUFY",
      locale: "en_US",
      title: post.meta.title,
      description: post.meta.description,
      publishedTime: post.meta.date,
      modifiedTime: post.meta.lastModified ?? post.meta.date,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: post.meta.title,
      description: post.meta.description,
      images,
    },
  };
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function formatDateIso(iso: string) {
  try {
    return new Date(iso).toISOString();
  } catch {
    return iso;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { meta, content } = post;
  const dateModified = meta.lastModified ?? meta.date;
  // Internal links to sibling articles (the blog index alone was the only path between posts).
  const related = getAllPosts()
    .filter((item) => item.slug !== slug)
    .slice(0, 2);

  return (
    <>
      <BlogJsonLd
        title={meta.title}
        description={meta.description}
        coverImage={meta.cover}
        coverAlt={meta.coverAlt}
        datePublished={formatDateIso(meta.date)}
        dateModified={formatDateIso(dateModified)}
        authorName={meta.author}
        slug={slug}
      />
      <BreadcrumbJsonLd items={[
        { name: "Home", href: "/" },
        { name: "Journal", href: "/blog/" },
        { name: meta.title, href: `/blog/${slug}/` },
      ]} />
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <Link href="/blog" className="text-sm font-semibold text-[#e85d04] hover:underline">
            &larr; All articles
          </Link>
          {meta.cover ? (
            <figure className="mt-8">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-sm sm:aspect-[2/1]">
                <Image
                  src={meta.cover}
                  alt={meta.coverAlt ?? meta.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                  priority
                />
              </div>
            </figure>
          ) : null}
          <header className="mt-8 border-b border-stone-200 pb-10">
            <div className="flex flex-wrap items-center gap-3 text-sm text-stone-400">
              <time dateTime={formatDateIso(meta.date)}>{formatDate(meta.date)}</time>
              {dateModified !== meta.date && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span>Updated <time dateTime={formatDateIso(dateModified)}>{formatDate(dateModified)}</time></span>
                </>
              )}
            </div>
            <h1 className="mt-2 font-[family-name:var(--font-outfit)] text-4xl font-extrabold tracking-tight text-stone-900 sm:text-[2.75rem] sm:leading-tight">
              {meta.title}
            </h1>
            <p className="mt-4 text-lg text-stone-600 leading-relaxed">{meta.description}</p>
            {meta.author && (
              <p className="mt-6 text-sm font-medium text-stone-500">
                By {meta.author}
                <span className="mx-1.5 text-stone-300" aria-hidden="true">|</span>
                <span className="text-stone-400">XRUFY Journal</span>
              </p>
            )}
          </header>
          <div className="pt-10">
            <BlogMarkdown content={content} />
          </div>

          {related.length > 0 && (
            <aside
              aria-labelledby="related-heading"
              className="mt-16 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8"
            >
              <h2
                id="related-heading"
                className="font-[family-name:var(--font-outfit)] text-lg font-bold text-stone-900"
              >
                More from the XRUFY Journal
              </h2>
              <ul className="mt-4 divide-y divide-stone-200">
                {related.map((item) => (
                  <li key={item.slug} className="py-4 first:pt-0 last:pb-0">
                    <Link
                      href={`/blog/${item.slug}/`}
                      className="font-semibold text-[#c94f03] underline-offset-2 hover:underline"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">{item.description}</p>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <aside
            aria-labelledby="product-cta-heading"
            className="mt-10 rounded-2xl border border-orange-200 bg-[#fffaf5] p-6 sm:p-8"
          >
            <h2
              id="product-cta-heading"
              className="font-[family-name:var(--font-outfit)] text-lg font-bold text-stone-900"
            >
              The XRUFY building block set
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Interlocking farm pieces that snap together sideways and upward, in 52, 80 and 122-piece sets with
              storage and a manual. For ages 3&ndash;8 &mdash; sold on Amazon.com with shipping across the US and Canada.
            </p>
            <a
              href={AMAZON_PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-full bg-[#e85d04] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c94f03]"
            >
              Shop on Amazon &nearr;
            </a>
          </aside>

          <footer className="mt-10 rounded-2xl border border-stone-200 bg-[#f7f7f5] p-6 sm:p-8">
            <p className="font-[family-name:var(--font-outfit)] text-lg font-bold text-stone-900">Keep exploring</p>
            <p className="mt-2 text-sm text-stone-600">
              Questions or ideas for the next article? We read every message on the Support page.
            </p>
            <Link
              href="/support"
              className="mt-4 inline-flex rounded-full bg-[#e85d04] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c94f03]"
            >
              Contact &amp; feedback
            </Link>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}
