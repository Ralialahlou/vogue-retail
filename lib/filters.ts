import { Product } from "../data/products";
import { BrandSlug } from "../data/brands";

export type SortKey = "nouveautes" | "prix-asc" | "prix-desc" | "populaire";

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "nouveautes", label: "Nouveautés" },
  { key: "populaire", label: "Meilleures ventes" },
  { key: "prix-asc", label: "Prix croissant" },
  { key: "prix-desc", label: "Prix décroissant" },
];

export interface FilterState {
  brands: BrandSlug[];
  category: string | null;
  subcategory: string | null;
  materials: string[];
  colors: string[];
  sizes: string[];
  maxPrice: number | null;
  sort: SortKey;
}

export const DEFAULT_FILTERS: FilterState = {
  brands: [],
  category: null,
  subcategory: null,
  materials: [],
  colors: [],
  sizes: [],
  maxPrice: null,
  sort: "nouveautes",
};

export function toggleInArray<T>(arr: T[], value: T): T[] {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

function sortProducts(items: Product[], sort: SortKey): Product[] {
  const arr = [...items];
  switch (sort) {
    case "prix-asc":
      return arr.sort((a, b) => a.price - b.price);
    case "prix-desc":
      return arr.sort((a, b) => b.price - a.price);
    case "populaire":
      return arr.sort((a, b) => Number(!!b.isBestseller) - Number(!!a.isBestseller));
    case "nouveautes":
    default:
      return arr.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
  }
}

export function applyFilters(items: Product[], filters: FilterState): Product[] {
  const filtered = items.filter((p) => {
    if (filters.brands.length && !filters.brands.includes(p.brand)) return false;
    if (filters.category && p.category !== filters.category) return false;
    if (filters.subcategory && p.subcategory !== filters.subcategory) return false;
    if (filters.materials.length && !p.materials.some((m) => filters.materials.includes(m)))
      return false;
    if (filters.colors.length && !p.colors.some((c) => filters.colors.includes(c.name)))
      return false;
    if (filters.sizes.length && !p.sizes.some((s) => filters.sizes.includes(s))) return false;
    if (filters.maxPrice !== null && p.price > filters.maxPrice) return false;
    return true;
  });
  return sortProducts(filtered, filters.sort);
}

function uniq<T>(items: T[]): T[] {
  return Array.from(new Set(items));
}

export interface Facets {
  brands: BrandSlug[];
  categories: string[];
  subcategories: string[];
  materials: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  maxPrice: number;
}

/** Facet values are computed from `scoped` (already filtered by category, e.g.) so
 * options never go stale/impossible once other filters narrow the result set. */
export function computeFacets(scoped: Product[]): Facets {
  const colorMap = new Map<string, string>();
  scoped.forEach((p) => p.colors.forEach((c) => colorMap.set(c.name, c.hex)));

  return {
    brands: uniq(scoped.map((p) => p.brand)),
    categories: uniq(scoped.map((p) => p.category)),
    subcategories: uniq(scoped.map((p) => p.subcategory).filter((s): s is string => !!s)),
    materials: uniq(scoped.flatMap((p) => p.materials)).sort(),
    colors: Array.from(colorMap.entries()).map(([name, hex]) => ({ name, hex })),
    sizes: uniq(scoped.flatMap((p) => p.sizes)),
    maxPrice: scoped.reduce((max, p) => Math.max(max, p.price), 0),
  };
}

export const PRICE_CEILINGS = [500, 1000, 1500, 2500];

// Purely a display grouping — inspired by how Net-a-Porter/ASOS/Revolve group
// garment categories under section headers in their filter sidebars and nav.
// The underlying `category` values are unchanged; this only affects how the
// sidebar/mega-menu organize them visually.
const CATEGORY_GROUPS: Record<string, string> = {
  Robes: "Vêtements",
  Vestes: "Vêtements",
  Manteaux: "Vêtements",
  Pulls: "Vêtements",
  Chemises: "Vêtements",
  Pantalons: "Vêtements",
  Denim: "Vêtements",
  "T-shirts": "Vêtements",
  Tailleurs: "Vêtements",
  Sport: "Vêtements",
  Lingerie: "Lingerie & Nuit",
  Nuit: "Lingerie & Nuit",
  Homewear: "Lingerie & Nuit",
  Bain: "Lingerie & Nuit",
  Accessoires: "Accessoires",
};

const GROUP_ORDER = ["Vêtements", "Lingerie & Nuit", "Accessoires", "Autres"];

export function groupCategories(categories: string[]): { group: string; categories: string[] }[] {
  const groups = new Map<string, string[]>();
  for (const cat of categories) {
    const group = CATEGORY_GROUPS[cat] ?? "Autres";
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group)!.push(cat);
  }
  return GROUP_ORDER.filter((g) => groups.has(g)).map((g) => ({
    group: g,
    categories: groups.get(g)!,
  }));
}
