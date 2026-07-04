import { BrandSlug } from "./brands";
import { hashString } from "../lib/hash";
import { stores } from "./stores";

export interface ColorOption {
  name: string;
  hex: string;
}

export type Department = "femme" | "homme" | "enfants";

export interface Product {
  id: string;
  brand: BrandSlug;
  /** Sub-brand slug, e.g. Women'secret's "hi-bye" or "dash-and-stars" — see Brand.subBrands. */
  subBrand?: string;
  name: string;
  category: string;
  subcategory?: string;
  department: Department;
  price: number;
  compareAtPrice?: number;
  isNew?: boolean;
  isBestseller?: boolean;
  colors: ColorOption[];
  sizes: string[];
  materials: string[];
  description: string;
  details: string[];
  tone: number;
}

export const products: Product[] = [
  // Women'secret
  {
    id: "ws-01",
    brand: "womens-secret",
    subBrand: "womens-secret",
    name: "Soutien-gorge balconnet Douceur",
    category: "Lingerie",
    subcategory: "Soutiens-gorge",
    department: "femme",
    price: 349,
    isNew: true,
    isBestseller: true,
    colors: [
      { name: "Noir", hex: "#1A1816" },
      { name: "Nude", hex: "#D9BFA6" },
      { name: "Bordeaux", hex: "#6E2A34" },
    ],
    sizes: ["85B", "90B", "90C", "95C", "95D"],
    materials: ["Dentelle", "Tulle"],
    description:
      "Un balconnet à l'armature légère et à la dentelle française, pensé pour un maintien tout en douceur au quotidien.",
    details: [
      "Dentelle élastique et tulle respirant",
      "Armatures enveloppantes, bretelles réglables",
      "Lavage à la main recommandé",
    ],
    tone: 0,
  },
  {
    id: "ws-02",
    brand: "womens-secret",
    subBrand: "dash-and-stars",
    name: "Ensemble pyjama Satin Nuit",
    category: "Nuit",
    subcategory: "Pyjamas",
    department: "femme",
    price: 449,
    compareAtPrice: 549,
    colors: [
      { name: "Champagne", hex: "#D8C7A6" },
      { name: "Encre", hex: "#232323" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    materials: ["Satin"],
    description:
      "Chemise et pantalon en satin fluide, pour des nuits aussi confortables qu'élégantes.",
    details: [
      "Satin doux, coupe droite",
      "Fermeture boutonnée, poches passepoilées",
      "Lavage en machine 30°C",
    ],
    tone: 1,
  },
  {
    id: "ws-03",
    brand: "womens-secret",
    subBrand: "hi-bye",
    name: "Bikini triangle Riviera",
    category: "Bain",
    department: "femme",
    price: 379,
    isNew: true,
    colors: [
      { name: "Terracotta", hex: "#B5583B" },
      { name: "Marine", hex: "#233047" },
    ],
    sizes: ["XS", "S", "M", "L"],
    materials: ["Polyester"],
    description:
      "Un maillot deux pièces à la coupe ajustable, taillé dans un tissu technique qui résiste au chlore et au sel.",
    details: [
      "Bretelles et dos réglables",
      "Doublure intégrale",
      "Séchage rapide",
    ],
    tone: 2,
  },
  {
    id: "ws-04",
    brand: "womens-secret",
    subBrand: "dash-and-stars",
    name: "Robe de chambre Cocooning",
    category: "Homewear",
    department: "femme",
    price: 599,
    compareAtPrice: 699,
    colors: [{ name: "Camel", hex: "#B08D5B" }, { name: "Gris perle", hex: "#C9C6C1" }],
    sizes: ["S/M", "L/XL"],
    materials: ["Peluche"],
    description:
      "Une robe de chambre en maille peluche, ceinturée, pour prolonger le confort du lit jusqu'au salon.",
    details: ["Maille peluche ultra-douce", "Ceinture à nouer", "Deux poches"],
    tone: 3,
  },
  {
    id: "ws-05",
    brand: "womens-secret",
    subBrand: "womens-secret",
    name: "Culotte coton Essentiel (lot de 3)",
    category: "Lingerie",
    subcategory: "Culottes",
    department: "femme",
    price: 249,
    isBestseller: true,
    colors: [{ name: "Assortiment neutre", hex: "#CFC9BC" }],
    sizes: ["36", "38", "40", "42", "44"],
    materials: ["Coton", "Élasthanne"],
    description:
      "Le lot indispensable en coton biologique, pour un confort de tous les jours sans compromis.",
    details: ["92% coton bio, 8% élasthanne", "Taille basse", "Lavage 40°C"],
    tone: 4,
  },
  {
    id: "ws-06",
    brand: "womens-secret",
    subBrand: "dash-and-stars",
    name: "Nuisette dentelle Lune",
    category: "Nuit",
    subcategory: "Nuisettes",
    department: "femme",
    price: 329,
    colors: [{ name: "Poudre", hex: "#DDC2C4" }, { name: "Noir", hex: "#1A1816" }],
    sizes: ["XS", "S", "M", "L"],
    materials: ["Dentelle"],
    description:
      "Une nuisette courte à fines bretelles, bordée de dentelle, pour des nuits légères.",
    details: ["Voile et dentelle extensible", "Bretelles fines réglables"],
    tone: 0,
  },

  // Cortefiel
  {
    id: "cf-01",
    brand: "cortefiel",
    name: "Blazer structuré en laine mélangée",
    category: "Vestes",
    subcategory: "Blazers",
    department: "femme",
    price: 1290,
    isNew: true,
    isBestseller: true,
    colors: [{ name: "Anthracite", hex: "#3B3B3D" }, { name: "Camel", hex: "#A9803F" }],
    sizes: ["36", "38", "40", "42", "44"],
    materials: ["Laine", "Polyester"],
    description:
      "Un blazer à l'épaule structurée et à la coupe cintrée, taillé dans une laine mélangée qui traverse les saisons.",
    details: [
      "70% laine, 30% polyester",
      "Doublure intérieure, deux poches passepoilées",
      "Nettoyage à sec",
    ],
    tone: 1,
  },
  {
    id: "cf-02",
    brand: "cortefiel",
    name: "Chemise popeline col français",
    category: "Chemises",
    subcategory: "Classiques",
    department: "homme",
    price: 590,
    colors: [{ name: "Blanc", hex: "#F4F1EA" }, { name: "Bleu ciel", hex: "#A9C0D6" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    materials: ["Coton"],
    description:
      "Une chemise en popeline de coton, au tombé impeccable, pensée pour le bureau comme pour le soir.",
    details: ["100% coton", "Col français, poignets boutonnés"],
    tone: 2,
  },
  {
    id: "cf-03",
    brand: "cortefiel",
    name: "Robe portefeuille en crêpe",
    category: "Robes",
    subcategory: "Midi",
    department: "femme",
    price: 890,
    isNew: true,
    colors: [{ name: "Bordeaux", hex: "#6E2A34" }, { name: "Noir", hex: "#1A1816" }],
    sizes: ["36", "38", "40", "42"],
    materials: ["Crêpe"],
    description:
      "Une robe portefeuille en crêpe fluide qui dessine la silhouette avec élégance, du bureau au dîner.",
    details: ["Crêpe fluide, doublure intégrale", "Nouée à la taille"],
    tone: 3,
  },
  {
    id: "cf-04",
    brand: "cortefiel",
    name: "Pantalon tailleur droit",
    category: "Pantalons",
    department: "femme",
    price: 690,
    compareAtPrice: 820,
    colors: [{ name: "Marine", hex: "#233047" }, { name: "Beige", hex: "#CBB994" }],
    sizes: ["36", "38", "40", "42", "44"],
    materials: ["Polyester", "Viscose"],
    description:
      "Un pantalon droit à pinces, taille haute, taillé pour une allure nette du matin au soir.",
    details: ["Tissu extensible 4 sens", "Fermeture zip et bouton"],
    tone: 4,
  },
  {
    id: "cf-05",
    brand: "cortefiel",
    name: "Pull col rond cachemire mélangé",
    category: "Pulls",
    department: "homme",
    price: 790,
    isBestseller: true,
    colors: [{ name: "Gris chiné", hex: "#B7B2A8" }, { name: "Vert sapin", hex: "#3F5D45" }],
    sizes: ["S", "M", "L", "XL"],
    materials: ["Laine", "Cachemire"],
    description:
      "Un pull épuré en laine et cachemire mélangés, pour une douceur qui dure toute la saison.",
    details: ["90% laine, 10% cachemire", "Entretien délicat"],
    tone: 0,
  },
  {
    id: "cf-06",
    brand: "cortefiel",
    name: "Manteau long en drap de laine",
    category: "Vestes",
    subcategory: "Manteaux",
    department: "femme",
    price: 1690,
    colors: [{ name: "Camel", hex: "#A9803F" }],
    sizes: ["36", "38", "40", "42"],
    materials: ["Laine", "Polyester"],
    description:
      "Un manteau long à la ligne épurée, dans un drap de laine dense qui protège sans alourdir.",
    details: ["80% laine, 20% polyester", "Doublure satinée"],
    tone: 1,
  },

  // Springfield
  {
    id: "sf-01",
    brand: "springfield",
    name: "Jean droit taille haute",
    category: "Denim",
    department: "femme",
    price: 490,
    isNew: true,
    isBestseller: true,
    colors: [{ name: "Bleu brut", hex: "#3B5473" }, { name: "Noir délavé", hex: "#2B2B2D" }],
    sizes: ["36", "38", "40", "42", "44"],
    materials: ["Coton", "Élasthanne"],
    description:
      "Un jean droit taille haute en denim confortable, la base intemporelle du dressing casual.",
    details: ["98% coton, 2% élasthanne", "Cinq poches"],
    tone: 2,
  },
  {
    id: "sf-02",
    brand: "springfield",
    name: "T-shirt col rond coton bio",
    category: "T-shirts",
    department: "homme",
    price: 199,
    isBestseller: true,
    colors: [
      { name: "Blanc", hex: "#F4F1EA" },
      { name: "Noir", hex: "#1A1816" },
      { name: "Kaki", hex: "#6B6A4E" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    materials: ["Coton"],
    description: "Le t-shirt essentiel en coton biologique, coupe régulière, à porter en toute saison.",
    details: ["100% coton bio", "Coupe régulière"],
    tone: 3,
  },
  {
    id: "sf-03",
    brand: "springfield",
    name: "Veste teddy matelassée",
    category: "Vestes",
    subcategory: "Teddys",
    department: "homme",
    price: 790,
    isNew: true,
    colors: [{ name: "Vert olive", hex: "#5C5E3F" }, { name: "Noir", hex: "#1A1816" }],
    sizes: ["S", "M", "L", "XL"],
    materials: ["Polyester"],
    description:
      "Une veste teddy à bandes contrastées et doublure matelassée, pour les intersaisons urbaines.",
    details: ["Extérieur polyester, doublure matelassée", "Fermeture zippée"],
    tone: 4,
  },
  {
    id: "sf-04",
    brand: "springfield",
    name: "Sweat à capuche molleton",
    category: "Sport",
    subcategory: "Sweats",
    department: "femme",
    price: 449,
    colors: [{ name: "Gris chiné", hex: "#B7B2A8" }, { name: "Marine", hex: "#233047" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    materials: ["Coton", "Polyester"],
    description: "Un sweat à capuche en molleton épais, coupe relax, pour les jours sans effort.",
    details: ["80% coton, 20% polyester", "Poche kangourou"],
    tone: 0,
  },
  {
    id: "sf-05",
    brand: "springfield",
    name: "Baskets running Flex",
    category: "Sport",
    subcategory: "Chaussures",
    department: "homme",
    price: 590,
    compareAtPrice: 690,
    colors: [{ name: "Blanc/Gris", hex: "#E7E3D8" }],
    sizes: ["39", "40", "41", "42", "43", "44"],
    materials: ["Polyester"],
    description: "Une paire de sneakers légères à semelle flexible, pensée pour la marche urbaine.",
    details: ["Tige textile respirante", "Semelle EVA légère"],
    tone: 1,
  },
  {
    id: "sf-06",
    brand: "springfield",
    name: "Chemise surdimensionnée à carreaux",
    category: "Chemises",
    subcategory: "Oversize",
    department: "femme",
    price: 390,
    compareAtPrice: 460,
    colors: [{ name: "Rouille/Écru", hex: "#B5583B" }],
    sizes: ["S", "M", "L", "XL"],
    materials: ["Coton"],
    description: "Une chemise surdimensionnée en flanelle à carreaux, à porter seule ou en surcouche.",
    details: ["100% coton flanelle", "Coupe oversize"],
    tone: 2,
  },

  // Pedro del Hierro
  {
    id: "pdh-01",
    brand: "pedro-del-hierro",
    name: "Manteau cintré en laine double face",
    category: "Manteaux",
    department: "femme",
    price: 2190,
    isNew: true,
    isBestseller: true,
    colors: [{ name: "Camel", hex: "#A9803F" }, { name: "Noir", hex: "#1A1816" }],
    sizes: ["36", "38", "40", "42"],
    materials: ["Laine"],
    description:
      "Un manteau cintré en laine double face, ligne pure et finitions couture, pour une élégance sans effort.",
    details: ["100% laine double face", "Fermeture boutonnée cachée"],
    tone: 3,
  },
  {
    id: "pdh-02",
    brand: "pedro-del-hierro",
    name: "Tailleur veste et pantalon",
    category: "Tailleurs",
    subcategory: "Ensembles",
    department: "homme",
    price: 1890,
    colors: [{ name: "Marine", hex: "#233047" }],
    sizes: ["36", "38", "40", "42", "44"],
    materials: ["Laine", "Élasthanne"],
    description:
      "Un tailleur deux pièces à la coupe précise, dans une laine légère qui garde sa tenue toute la journée.",
    details: ["96% laine, 4% élasthanne", "Veste doublée, pantalon droit"],
    tone: 4,
  },
  {
    id: "pdh-03",
    brand: "pedro-del-hierro",
    name: "Robe midi en soie mélangée",
    category: "Robes",
    subcategory: "Longue",
    department: "femme",
    price: 1290,
    isNew: true,
    colors: [{ name: "Bordeaux", hex: "#6E2A34" }, { name: "Encre", hex: "#232323" }],
    sizes: ["36", "38", "40", "42"],
    materials: ["Soie", "Viscose"],
    description:
      "Une robe midi fluide en soie mélangée, à la coupe fourreau, pour les journées qui se prolongent en soirée.",
    details: ["70% soie, 30% viscose", "Fermeture zip invisible au dos"],
    tone: 0,
  },
  {
    id: "pdh-04",
    brand: "pedro-del-hierro",
    name: "Écharpe en cachemire mélangé",
    category: "Accessoires",
    department: "homme",
    price: 490,
    colors: [{ name: "Camel", hex: "#A9803F" }, { name: "Gris perle", hex: "#C9C6C1" }],
    sizes: ["Taille unique"],
    materials: ["Laine", "Cachemire"],
    description: "Une écharpe généreuse en cachemire mélangé, tissée pour un tombé souple et chaud.",
    details: ["70% laine, 30% cachemire", "180 × 35 cm"],
    tone: 1,
  },
  {
    id: "pdh-05",
    brand: "pedro-del-hierro",
    name: "Chemise en soie à col chemisier",
    category: "Chemises",
    subcategory: "Chemisiers",
    department: "femme",
    price: 890,
    compareAtPrice: 990,
    colors: [{ name: "Écru", hex: "#E7E1D2" }],
    sizes: ["36", "38", "40", "42"],
    materials: ["Soie"],
    description: "Une chemise fluide en soie, col chemisier et manchettes boutonnées, pour un vestiaire raffiné.",
    details: ["100% soie", "Nettoyage à sec"],
    tone: 2,
  },
  {
    id: "pdh-06",
    brand: "pedro-del-hierro",
    name: "Pantalon de costume en laine",
    category: "Tailleurs",
    subcategory: "Pantalons de costume",
    department: "homme",
    price: 990,
    isBestseller: true,
    colors: [{ name: "Anthracite", hex: "#3B3B3D" }],
    sizes: ["36", "38", "40", "42", "44"],
    materials: ["Laine", "Élasthanne"],
    description: "Un pantalon de costume à pinces, taille haute, dans une laine fine à la tenue impeccable.",
    details: ["94% laine, 6% élasthanne"],
    tone: 3,
  },
];

export function productsForBrand(brand: BrandSlug): Product[] {
  return products.filter((p) => p.brand === brand);
}

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function newArrivals(): Product[] {
  return products.filter((p) => p.isNew);
}

export function bestsellers(): Product[] {
  return products.filter((p) => p.isBestseller);
}

export function productsForDepartment(department: Department): Product[] {
  return products.filter((p) => p.department === department);
}

export function categoriesForDepartment(department: Department): string[] {
  return Array.from(new Set(productsForDepartment(department).map((p) => p.category)));
}

// No live inventory feed exists in this demo, so stock is derived: a couple of
// products are deliberately marked fully sold out to exercise the "notify me"
// flow, and remaining products get a stable per-size stock signal from a hash
// of their id so the same size is always in/out of stock on repeat visits.
const FULLY_SOLD_OUT = new Set(["cf-02", "pdh-04"]);

export function isSizeInStock(productId: string, size: string): boolean {
  if (FULLY_SOLD_OUT.has(productId)) return false;
  return hashString(`${productId}-${size}`) % 6 !== 0;
}

export function isProductInStock(product: Product): boolean {
  return product.sizes.some((size) => isSizeInStock(product.id, size));
}

export interface StoreAvailability {
  storeId: string;
  storeName: string;
  city: string;
  inStock: boolean;
}

export function availabilityForProduct(product: Product): StoreAvailability[] {
  return stores
    .filter((s) => s.brands.includes(product.brand))
    .map((s) => ({
      storeId: s.id,
      storeName: s.name,
      city: s.city,
      inStock: hashString(`${product.id}-${s.id}`) % 5 !== 0,
    }));
}
