import { Brand } from "../data/brands";
import { Product, availabilityForProduct } from "../data/products";
import { Store } from "../data/stores";
import { SITE_NAME, SITE_URL, pageUrl } from "./seo";

/**
 * Only truthful, verifiable fields are included. No aggregateRating (no review
 * feature exists), no geo coordinates (no surveyed lat/long for these stores),
 * no product image (no real photography yet) — fabricating any of these would
 * violate Google's structured-data policies rather than just being incomplete.
 */

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.png`,
    brand: [
      { "@type": "Brand", name: "Women'secret" },
      { "@type": "Brand", name: "Cortefiel" },
      { "@type": "Brand", name: "Springfield" },
      { "@type": "Brand", name: "Pedro del Hierro" },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

export function productSchema(brand: Brand, product: Product) {
  const inStockSomewhere = availabilityForProduct(product).some((a) => a.inStock);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    category: product.category,
    brand: { "@type": "Brand", name: brand.name },
    offers: {
      "@type": "Offer",
      url: pageUrl(`/brand/${brand.slug}/product/${product.id}`),
      price: product.price.toFixed(2),
      priceCurrency: "MAD",
      availability: inStockSomewhere
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: SITE_NAME },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 30,
        applicableCountry: "MA",
      },
    },
  };
}

/** Converts "10h00 – 22h00" style copy into schema.org openingHours ("Mo-Su HH:MM-HH:MM"). */
function openingHoursFromCopy(hours: string): string | null {
  const match = hours.match(/(\d{1,2})h(\d{2})\s*[–-]\s*(\d{1,2})h(\d{2})/);
  if (!match) return null;
  const [, openH, openM, closeH, closeM] = match;
  return `Mo-Su ${openH.padStart(2, "0")}:${openM}-${closeH.padStart(2, "0")}:${closeM}`;
}

export function localBusinessSchema(store: Store) {
  const openingHours = openingHoursFromCopy(store.hours);
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "@id": `${pageUrl("/boutiques")}#${store.id}`,
    name: `${SITE_NAME} — ${store.name}`,
    url: pageUrl("/boutiques"),
    telephone: store.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: store.address,
      addressLocality: store.city,
      addressCountry: "MA",
    },
    ...(openingHours ? { openingHours } : {}),
    branchOf: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function storeListSchema(stores: Store[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: stores.map((store, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: localBusinessSchema(store),
    })),
  };
}
