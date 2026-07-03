import type { Metadata } from "expo-server";
import type { Brand } from "../data/brands";
import type { Product } from "../data/products";
import type { DepartmentInfo } from "../data/departments";
import { formatMAD } from "./format";

export const SITE_NAME = "Vogue Retail";
export const SITE_URL = "https://www.vogueretail.ma";

interface SeoInput {
  title: string;
  description: string;
  path: string;
}

export function pageTitle(title: string): string {
  return `${title} | ${SITE_NAME}`;
}

export function pageUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/** Truncates to `max` chars on a word boundary, appending "…" — keeps meta descriptions inside the ~155-160 char SERP snippet budget. */
export function truncateDescription(text: string, max = 155): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max - 1)}…`;
}

export function brandSeo(brand: Brand): SeoInput {
  return {
    title: `${brand.name} — Collection`,
    description: truncateDescription(
      `Découvrez la collection ${brand.name} au Maroc : ${brand.description}`
    ),
    path: `/brand/${brand.slug}`,
  };
}

export function departmentSeo(department: DepartmentInfo): SeoInput {
  return {
    title: `${department.label} — Toutes les marques`,
    description: truncateDescription(
      `Découvrez la mode ${department.label.toLowerCase()} de Women'secret, Cortefiel, Springfield et Pedro del Hierro, réunie au même endroit sur Vogue Retail.`
    ),
    path: `/departement/${department.slug}`,
  };
}

export function productSeo(brand: Brand, product: Product): SeoInput {
  return {
    title: `${product.name} — ${brand.name}`,
    description: truncateDescription(
      `${product.name} par ${brand.name}, ${formatMAD(product.price)}. ${product.description}`
    ),
    path: `/brand/${brand.slug}/product/${product.id}`,
  };
}

export function buildMetadata({ title, description, path }: SeoInput): Metadata {
  const fullTitle = pageTitle(title);
  const url = pageUrl(path);
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
