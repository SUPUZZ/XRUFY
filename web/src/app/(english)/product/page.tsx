import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { faqItems, faqSchemaItems } from "@/lib/faq";
import { AMAZON_PRODUCT_URL, GALLERY_IMAGES } from "@/lib/constants";
import { languageAlternates } from "@/lib/localization";
import { getSiteUrl } from "@/lib/seo";

const title = "XRUFY Building Blocks: 52, 80 & 122-Piece Farm Sets for Ages 3–8";
const description =
  "Compare the three XRUFY interlocking farm building block sets — 52, 80 and 122 pieces. BPA-free, washable, with storage and a manual. Shop on Amazon.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/product/", languages: languageAlternates("/product/") },
};

const siteUrl = getSiteUrl();

const sets = [
  {
    name: "L1 — Beginner set",
    pieces: "52 pieces",
    desc: "The starter box for a first XRUFY set: colorful interlocking pieces in a giftable color box — enough for one or two builders to learn the snap and finish a first barn.",
    best: "First set · ages 3–5 · gifting",
  },
  {
    name: "L2 — Intermediate set",
    pieces: "80 pieces",
    desc: "Adds more shapes and pieces for bigger structures, packed in a heavy-duty storage bin that doubles as the playroom tidy-up solution.",
    best: "Growing collections · 1–2 builders",
  },
  {
    name: "L3 — Classroom set",
    pieces: "122 pieces",
    desc: "The mega set in a jumbo storage box, sized for 3–4 children building together — the one teachers and playdate hosts reach for.",
    best: "Classrooms · siblings · group play",
  },
];

const productSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": `${siteUrl}/#product`,
      name: "XRUFY Interlocking Farm Building Blocks",
      description:
        "XRUFY interlocking farm building blocks in three set sizes — 52, 80 and 122 pieces. Snap-together horizontal, vertical, curved, circular and 3D pieces for building barns, fences, animals and children's own designs. High-density, non-toxic, BPA-free plastic with rounded edges; washable with soap and water. Ages 3 and up.",
      image: GALLERY_IMAGES.map((img) => img.src),
      url: `${siteUrl}/product/`,
      brand: { "@id": `${siteUrl}/#brand` },
      manufacturer: { "@id": `${siteUrl}/#organization` },
      category: "Toys & Games > Building Toys",
      audience: { "@type": "PeopleAudience", suggestedMinAge: 3, suggestedMaxAge: 8, suggestedGender: "unisex" },
      isFamilyFriendly: true,
      material: "Plastic",
      additionalProperty: [
        { "@type": "PropertyValue", name: "Set sizes", value: "L1: 52 pieces, L2: 80 pieces, L3: 122 pieces" },
        { "@type": "PropertyValue", name: "Theme", value: "Farm — barns, fences, animals" },
        { "@type": "PropertyValue", name: "Recommended age", value: "Ages 3–8" },
        { "@type": "PropertyValue", name: "Includes", value: "Interlocking pieces, storage box, instruction manual" },
      ],
      offers: {
        "@type": "Offer",
        url: AMAZON_PRODUCT_URL,
        availability: "https://schema.org/InStock",
        priceCurrency: "USD",
        eligibleRegion: [
          { "@type": "Country", name: "US" },
          { "@type": "Country", name: "CA" },
        ],
      },
    },
  ],
};

export default function ProductPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema).replace(/</g, "\\u003c") }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Product", href: "/product/" },
        ]}
      />
      <FaqJsonLd faqs={faqSchemaItems} />
      <Header />
      <main className="flex-1">
        <section className="border-b border-stone-200 bg-gradient-to-b from-orange-50/50 to-[#f7f7f5] px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e85d04]">Product</p>
            <h1 className="mt-3 font-[family-name:var(--font-outfit)] text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
              XRUFY Interlocking Farm Building Blocks
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone-600">
              One toy, three sizes. XRUFY pieces snap together horizontally, vertically, curved, circular and into 3D
              structures — so kids start with a flat fence and end up with a whole farm. Choose the set that fits your
              builder below.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={AMAZON_PRODUCT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#e85d04] px-7 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-[#c94f03]"
              >
                Shop on Amazon
              </a>
              <Link
                href="/support"
                className="inline-flex items-center justify-center rounded-full border-2 border-stone-200 bg-white px-7 py-3.5 text-base font-semibold text-stone-900 transition hover:border-stone-400"
              >
                Questions? Contact us
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-stone-900">
            Three sets, one system
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">
            Every set uses the same interlocking system, so pieces from different sizes combine as your collection grows.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {sets.map((set) => (
              <article
                key={set.name}
                className="flex flex-col rounded-2xl border border-stone-200 bg-[#f7f7f5] p-6 transition hover:border-orange-200 hover:shadow-sm"
              >
                <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-stone-900">{set.name}</h3>
                <p className="mt-1 text-sm font-semibold text-[#c94f03]">{set.pieces}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">{set.desc}</p>
                <p className="mt-4 border-t border-stone-200 pt-3 text-xs font-medium uppercase tracking-wide text-stone-500">
                  {set.best}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-stone-200 bg-white px-4 py-14 sm:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-stone-900">
                Built for open-ended farm play
              </h2>
              <p className="mt-4 leading-relaxed text-stone-600">
                Kids snap pieces into barns, fences, farm animals and their own architectural designs — then rebuild
                them. There is no single right answer to build toward, which is exactly the point: every session ends
                with a structure your child invented.
              </p>
              <ul className="mt-6 space-y-3 text-stone-600">
                <li className="flex gap-3"><span className="mt-1 text-[#e85d04]">▸</span>Horizontal, vertical, curved, circular and 3D pieces</li>
                <li className="flex gap-3"><span className="mt-1 text-[#e85d04]">▸</span>Fine motor skills, hand-eye coordination, spatial reasoning</li>
                <li className="flex gap-3"><span className="mt-1 text-[#e85d04]">▸</span>Enough pieces for siblings to build side by side</li>
              </ul>
            </div>
            <Image
              src={GALLERY_IMAGES[0].src}
              alt={GALLERY_IMAGES[0].alt}
              width={800}
              height={800}
              className="h-auto w-full rounded-3xl border border-stone-200 bg-white object-contain p-4"
            />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-stone-900">
                Materials &amp; safety
              </h2>
              <ul className="mt-5 space-y-3 leading-relaxed text-stone-600">
                <li>High-density, non-toxic, BPA-free plastic</li>
                <li>Fully rounded, splinter-free edges — sized for small hands</li>
                <li>Washable with soap and water</li>
                <li>Storage box and full-color instruction manual included</li>
              </ul>
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-stone-900">Age guidance</h2>
              <p className="mt-5 leading-relaxed text-stone-600">
                Recommended for ages 3–8; manufacturer&rsquo;s minimum age is 3 years. Younger builders start with flat
                2D linking and progress to complex 3D structures at their own pace.
              </p>
              <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <strong>WARNING: CHOKING HAZARD — Small parts.</strong> Not for children under 3 years. Adult
                supervision is recommended for young builders.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-stone-200 bg-white px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-stone-900">
              Frequently asked questions
            </h2>
            <FaqAccordion items={faqItems} className="mt-8" />
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <h2 className="font-[family-name:var(--font-outfit)] text-3xl font-bold text-stone-900">
            Ready to build the farm?
          </h2>
          <p className="mt-4 leading-relaxed text-stone-600">
            All three XRUFY sets ship through Amazon with fast delivery across the United States and Canada, backed by
            Amazon&rsquo;s return policy and our support team.
          </p>
          <a
            href={AMAZON_PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#e85d04] px-8 py-4 text-base font-semibold text-white shadow-md transition hover:bg-[#c94f03]"
          >
            Shop on Amazon
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
