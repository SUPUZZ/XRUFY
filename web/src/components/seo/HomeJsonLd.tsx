import { AMAZON_PRODUCT_URL, GALLERY_IMAGES } from "@/lib/constants";
import { getSiteUrl, HOME_DESCRIPTION, SITE_NAME } from "@/lib/seo";

/**
 * Structured data for the homepage: Organization, WebSite, WebPage and the
 * XRUFY product (offer hosted on Amazon).
 *
 * Notes:
 * - No WebSite.SearchAction: the site has no search endpoint, and pointing
 *   `target` at the contact form is an invalid action (Search Console error).
 * - No FAQPage here: FAQ rich results require the Q&A to be visible on the
 *   page; the visible FAQ lives on /support/ with its own FAQPage markup.
 * - No hardcoded price: the Amazon offer changes (and varies by 52/80/122-piece
 *   option), so a stale "$19.99" would disagree with the listing.
 *
 * @see https://developers.google.com/search/docs/appearance/structured-data/product
 */
export function HomeJsonLd() {
  const siteUrl = getSiteUrl();
  const productImages = GALLERY_IMAGES.map((img) => img.src);
  const logoUrl = `${siteUrl}/logo-512.png`;

  const graph = [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: SITE_NAME,
      legalName: "Maoming Hukang Technology Co., Ltd.",
      url: siteUrl,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Maoming",
        addressRegion: "Guangdong",
        addressCountry: "CN",
      },
      description: HOME_DESCRIPTION,
      email: "xrufy_brand@163.com",
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: logoUrl,
        contentUrl: logoUrl,
        width: 512,
        height: 512,
        caption: SITE_NAME,
      },
      image: { "@id": `${siteUrl}/#logo` },
      slogan: "Interlocking construction toys for preschool creators.",
      foundingDate: "2025",
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Canada" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Support",
        email: "xrufy_brand@163.com",
        availableLanguage: ["English"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: SITE_NAME,
      url: siteUrl,
      description: HOME_DESCRIPTION,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: `${siteUrl}/`,
      name: `${SITE_NAME} — Interlocking Building Blocks for Kids Ages 3–8`,
      description: HOME_DESCRIPTION,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#product` },
      primaryImageOfPage: { "@id": `${siteUrl}/#primaryimage` },
      datePublished: "2025-06-01",
      dateModified: "2026-12-31",
      inLanguage: "en-US",
    },
    {
      "@type": "ImageObject",
      "@id": `${siteUrl}/#primaryimage`,
      url: productImages[0],
      caption: "XRUFY interlocking building blocks for kids ages 3–8",
    },
    {
      "@type": "Product",
      "@id": `${siteUrl}/#product`,
      name: "XRUFY Interlocking Farm Building Blocks — 52/80/122-Piece Sets for Kids Ages 3–8",
      description:
        "XRUFY interlocking farm building blocks for preschoolers. Snap-together STEAM sets in 52, 80 and 122 pieces for building barns, fences and animals. Ideal for open-ended play, fine motor skills, and early STEM learning for ages 3–8. Available on Amazon.com with shipping to the United States and Canada.",
      image: productImages,
      url: `${siteUrl}/`,
      brand: { "@type": "Brand", name: SITE_NAME },
      manufacturer: { "@id": `${siteUrl}/#organization` },
      category: "Toys & Games > Building Toys",
      audience: {
        "@type": "PeopleAudience",
        suggestedMinAge: 3,
        suggestedMaxAge: 8,
        suggestedGender: "unisex",
      },
      isFamilyFriendly: true,
      material: "Plastic",
      additionalProperty: [
        { "@type": "PropertyValue", name: "Recommended age", value: "Ages 3–8" },
        { "@type": "PropertyValue", name: "Piece count", value: "52, 80 or 122 (L1/L2/L3 sets)" },
        { "@type": "PropertyValue", name: "Play type", value: "Open-ended, STEAM, interlocking construction" },
        { "@type": "PropertyValue", name: "Includes", value: "Storage box, instruction manual; BPA-free plastic" },
      ],
      offers: {
        "@type": "Offer",
        "@id": `${siteUrl}/#offer`,
        url: AMAZON_PRODUCT_URL,
        availability: "https://schema.org/InStock",
        priceCurrency: "USD",
        eligibleRegion: [
          { "@type": "Country", name: "US" },
          { "@type": "Country", name: "CA" },
        ],
        seller: {
          "@type": "Organization",
          name: "Amazon.com",
          url: "https://www.amazon.com/",
        },
      },
    },
  ];

  const json = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }}
    />
  );
}
