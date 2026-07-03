export type BrandSlug =
  | "womens-secret"
  | "cortefiel"
  | "springfield"
  | "pedro-del-hierro";

export interface Brand {
  slug: BrandSlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  heritage: string;
  logo: any;
  categories: string[];
  /** Signature accent color used for brand-page trims, badges and the brand rail. */
  accent: string;
}

export const brands: Brand[] = [
  {
    slug: "womens-secret",
    name: "Women'secret",
    shortName: "Women'secret",
    tagline: "Lingerie, nuit & bain",
    description:
      "Lingerie, homewear et maillots de bain pensés pour le quotidien des femmes, entre confort et féminité.",
    heritage:
      "Née en Espagne en 2001, Women'secret a redéfini la lingerie en y ajoutant humour et complicité féminine, avant de devenir une référence internationale du bien-être au féminin.",
    logo: require("../assets/brands/womens-secret.webp"),
    categories: ["Lingerie", "Nuit", "Bain", "Homewear"],
    accent: "#B9636F",
  },
  {
    slug: "cortefiel",
    name: "Cortefiel",
    shortName: "Cortefiel",
    tagline: "Prêt-à-porter contemporain",
    description:
      "Des vestiaires masculins et féminins épurés, taillés pour durer, entre matières nobles et coupes justes.",
    heritage:
      "Fondée à Madrid en 1880, Cortefiel est l'une des plus anciennes maisons de mode espagnoles, pionnière du prêt-à-porter de qualité en Europe.",
    logo: require("../assets/brands/cortefiel.webp"),
    categories: ["Vestes", "Chemises", "Robes", "Pantalons"],
    accent: "#48607E",
  },
  {
    slug: "springfield",
    name: "Springfield",
    shortName: "Springfield",
    tagline: "Casual pour toute la famille",
    description:
      "Une mode décontractée et actuelle, pensée pour suivre le rythme d'une vie urbaine et active.",
    heritage:
      "Lancée en 1988, Springfield a imposé un casualwear urbain et accessible, aujourd'hui présent dans plus de trente pays.",
    logo: require("../assets/brands/springfield.webp"),
    categories: ["Denim", "T-shirts", "Vestes", "Sport"],
    accent: "#3F5D45",
  },
  {
    slug: "pedro-del-hierro",
    name: "Pedro del Hierro",
    shortName: "Pedro del Hierro",
    tagline: "Élégance intemporelle",
    description:
      "Une garde-robe raffinée à la coupe précise, pour une élégance discrète qui traverse les saisons.",
    heritage:
      "Le couturier Pedro del Hierro fonde sa maison à Madrid en 1985, aujourd'hui synonyme d'élégance espagnole contemporaine.",
    logo: require("../assets/brands/pedro-del-hierro.webp"),
    categories: ["Manteaux", "Tailleurs", "Robes", "Accessoires"],
    accent: "#9C7A3C",
  },
];

export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}
