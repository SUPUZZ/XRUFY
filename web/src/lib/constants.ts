export const AMAZON_PRODUCT_URL =
  "https://www.amazon.com/XRUFY-Interlocking-Construction-Educational-Preschoolers/dp/B0GDLQ79BF";

export const BRAND_EMAIL = "xrufy_brand@163.com";

export const BRAND_TAGLINE = "Interlocking construction toys for preschool creators.";

/** Hero 右侧主视觉 */
export const HERO_FEATURE_IMAGE = {
  src: "/family-scene-north-american.webp",
  alt: "North American family with young children—warm, everyday home scene",
} as const;

export const GALLERY_IMAGES = [
  {
    src: "https://m.media-amazon.com/images/I/71i2MLp1juL._AC_SL1500_.jpg",
    alt: "XRUFY interlocking building blocks for kids—farm-themed STEAM construction set with colorful pieces",
    caption: "Colorful builds",
  },
  {
    src: "https://m.media-amazon.com/images/I/71rEo25cklL._AC_SL1500_.jpg",
    alt: "XRUFY construction toy—preschool educational interlocking blocks with farm animals and open-ended builds",
    caption: "Play & imagination",
  },
  {
    src: "https://m.media-amazon.com/images/I/81vq3CTIt5L._AC_SL1500_.jpg",
    alt: "XRUFY STEAM set—storage bin, building manual, and kit layout for ages 3–8",
    caption: "Everything included",
  },
] as const;

/**
 * AggregateOffer for the three set variants (Google's recommended shape for
 * multi-variant products). Prices snapshot from Amazon US on 2026-12-31:
 * L1 52 pcs $23.00 (B0GYFWF31L), L2 80 pcs $36.99 (B0GY56TWCT), L3 122 pcs $56.99
 * (B0GDLQ79BF). Refresh lowPrice/highPrice/priceValidUntil when prices change —
 * Rich Results Test reports an error if price fields are missing or stale.
 */
export const PRODUCT_AGGREGATE_OFFER = {
  "@type": "AggregateOffer",
  lowPrice: "23.00",
  highPrice: "56.99",
  priceCurrency: "USD",
  offerCount: 3,
  priceValidUntil: "2027-03-31",
  availability: "https://schema.org/InStock",
  url: AMAZON_PRODUCT_URL,
  eligibleRegion: [
    { "@type": "Country", name: "US" },
    { "@type": "Country", name: "CA" },
  ],
} as const;
