import { BrandSlug } from "../data/brands";

// A handful of real editorial photos we have on hand, mapped onto the
// closest-matching catalog items and brand spreads. Everything else still
// falls back to the illustrated PlaceholderArt system — most SKUs here are
// fictional placeholders with no corresponding real photo.
export const PRODUCT_IMAGES: Partial<Record<string, any[]>> = {
  "ws-03": [require("../assets/editorial/womens-secret/bain-crochet.webp")],
  "cf-03": [
    require("../assets/editorial/cortefiel/robe-bleue.webp"),
    require("../assets/editorial/cortefiel/robe-crochet-1.webp"),
    require("../assets/editorial/cortefiel/robe-crochet-2.webp"),
  ],
  "sf-01": [require("../assets/editorial/springfield/denim-large.webp")],
  "sf-02": [require("../assets/editorial/springfield/top-crochet.webp")],
};

export function getProductImages(productId: string): any[] | undefined {
  return PRODUCT_IMAGES[productId];
}

interface BrandEditorialImage {
  main: any;
  inset?: any;
}

export const BRAND_EDITORIAL_IMAGES: Record<BrandSlug, BrandEditorialImage> = {
  "womens-secret": {
    main: require("../assets/editorial/womens-secret/look-1-jumpsuit-full.webp"),
    inset: require("../assets/editorial/womens-secret/bain-crochet.webp"),
  },
  cortefiel: {
    main: require("../assets/editorial/cortefiel/ensemble-vichy.png"),
    inset: require("../assets/editorial/cortefiel/robe-bleue.webp"),
  },
  springfield: {
    main: require("../assets/editorial/springfield/denim-large.webp"),
    inset: require("../assets/editorial/springfield/robe-crochet-marron.webp"),
  },
  "pedro-del-hierro": {
    main: require("../assets/editorial/pedro-del-hierro/homme-01.png"),
  },
};
