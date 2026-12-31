type RedirectPageProps = {
  href: string;
  title?: string;
  message?: string;
};

/**
 * Static-export friendly redirect (301-style) for retired URLs:
 * <meta http-equiv="refresh"> + JS replace + a visible link as fallback.
 * The page carrying it should set `robots: { index: false }` and point its
 * canonical at the destination.
 */
export function RedirectPage({
  href,
  title = "This page has moved",
  message = "The address of this article has changed. You are being redirected to the updated page.",
}: RedirectPageProps) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${href}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(href)} + window.location.search + window.location.hash);`,
        }}
      />
      <main id="main" className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">XRUFY</p>
        <h1 className="mt-3 font-[family-name:var(--font-outfit)] text-3xl font-extrabold tracking-tight text-stone-900">
          {title}
        </h1>
        <p className="mt-4 text-stone-600">{message}</p>
        <a
          href={href}
          className="mt-6 inline-flex rounded-full bg-[#e85d04] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c94f03]"
        >
          Continue to the article
        </a>
      </main>
    </>
  );
}
