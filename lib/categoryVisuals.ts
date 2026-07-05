import { MaterialCommunityIcons } from "@expo/vector-icons";

export interface CategoryVisual {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  /** Light → accent → deep — a graduated backdrop, the way editorial fashion photography lights a paper backdrop rather than a flat two-tone swatch. */
  tones: [string, string, string];
  accent: string;
}

const CATEGORY_VISUALS: Record<string, CategoryVisual> = {
  Lingerie: { icon: "tshirt-crew-outline", tones: ["#F5E6E9", "#B9636F", "#7A3143"], accent: "#B9636F" },
  Nuit: { icon: "weather-night", tones: ["#E9DEEC", "#5B3A52", "#3A2335"], accent: "#5B3A52" },
  Bain: { icon: "swim", tones: ["#D8ECEA", "#2E6E68", "#163B37"], accent: "#2E6E68" },
  Homewear: { icon: "coat-rack", tones: ["#F3E9D8", "#B08D5B", "#7A5C34"], accent: "#B08D5B" },
  Vestes: { icon: "hanger", tones: ["#ECE4D8", "#5C4A32", "#362A1C"], accent: "#5C4A32" },
  Chemises: { icon: "tshirt-v-outline", tones: ["#E2ECF2", "#48607E", "#293B4F"], accent: "#48607E" },
  Robes: { icon: "flower-tulip-outline", tones: ["#F0DEE1", "#6E2A34", "#430F17"], accent: "#6E2A34" },
  Pantalons: { icon: "hanger", tones: ["#E8E5D9", "#6B6A4E", "#3F3E2C"], accent: "#6B6A4E" },
  Pulls: { icon: "tshirt-crew", tones: ["#ECE7DD", "#3F5D45", "#223428"], accent: "#3F5D45" },
  Denim: { icon: "tshirt-crew-outline", tones: ["#DCE5EC", "#2F4A66", "#182B3D"], accent: "#2F4A66" },
  "T-shirts": { icon: "tshirt-crew", tones: ["#F5E9CD", "#C08A34", "#7A551E"], accent: "#C08A34" },
  Sport: { icon: "shoe-sneaker", tones: ["#E1E7EE", "#33506B", "#1C2E3D"], accent: "#33506B" },
  Manteaux: { icon: "hanger", tones: ["#ECE2D3", "#4A3A22", "#2A2012"], accent: "#4A3A22" },
  Tailleurs: { icon: "tie", tones: ["#E3E6EA", "#233047", "#121B29"], accent: "#233047" },
  Accessoires: { icon: "necklace", tones: ["#F1EADA", "#9C7A3C", "#5F4924"], accent: "#9C7A3C" },
};

const DEFAULT_VISUAL: CategoryVisual = {
  icon: "hanger",
  tones: ["#EDE7DA", "#CBBFA6", "#8A7A5C"],
  accent: "#8A8378",
};

export function categoryVisual(category: string): CategoryVisual {
  return CATEGORY_VISUALS[category] ?? DEFAULT_VISUAL;
}
