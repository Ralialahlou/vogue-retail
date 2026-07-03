import { products, Product } from "../data/products";
import { getBrand } from "../data/brands";

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) => {
    const brand = getBrand(p.brand);
    const haystack = [p.name, p.category, brand?.name, brand?.shortName]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
