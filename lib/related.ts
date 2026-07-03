import { products, Product } from "../data/products";

/** Cross-brand picks for "other products you might like" — one from each of
 * the other three brands where possible, preferring a category+department
 * match, then department only, then that brand's bestsellers/new arrivals. */
export function crossBrandRelated(product: Product, limit = 4): Product[] {
  const otherBrandProducts = products.filter((p) => p.brand !== product.brand);
  const brands = Array.from(new Set(otherBrandProducts.map((p) => p.brand)));

  const pickForBrand = (brand: string): Product | null => {
    const pool = otherBrandProducts.filter((p) => p.brand === brand);
    const sameCategoryAndDept = pool.find(
      (p) => p.category === product.category && p.department === product.department
    );
    if (sameCategoryAndDept) return sameCategoryAndDept;
    const sameDept = pool.find((p) => p.department === product.department);
    if (sameDept) return sameDept;
    const featured = pool.find((p) => p.isBestseller || p.isNew);
    if (featured) return featured;
    return pool[0] ?? null;
  };

  const picks = brands.map(pickForBrand).filter((p): p is Product => p !== null);
  return picks.slice(0, limit);
}
