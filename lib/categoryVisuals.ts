import { MaterialCommunityIcons } from "@expo/vector-icons";

export interface CategoryVisual {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  tones: [string, string];
  accent: string;
}

// Duotones are deliberately more saturated than the neutral UI palette so
// product art reads as photography-adjacent rather than a flat UI swatch.
const CATEGORY_VISUALS: Record<string, CategoryVisual> = {
  Lingerie: { icon: "tshirt-crew-outline", tones: ["#F2DCE0", "#B9636F"], accent: "#B9636F" },
  Nuit: { icon: "weather-night", tones: ["#E4D9E8", "#5B3A52"], accent: "#5B3A52" },
  Bain: { icon: "swim", tones: ["#CFE3E1", "#2E6E68"], accent: "#2E6E68" },
  Homewear: { icon: "coat-rack", tones: ["#EFE3D2", "#B08D5B"], accent: "#B08D5B" },
  Vestes: { icon: "hanger", tones: ["#E6DED2", "#5C4A32"], accent: "#5C4A32" },
  Chemises: { icon: "tshirt-v-outline", tones: ["#DCE6EE", "#48607E"], accent: "#48607E" },
  Robes: { icon: "flower-tulip-outline", tones: ["#EAD9DC", "#6E2A34"], accent: "#6E2A34" },
  Pantalons: { icon: "hanger", tones: ["#E3E0D4", "#6B6A4E"], accent: "#6B6A4E" },
  Pulls: { icon: "tshirt-crew", tones: ["#E7E2D9", "#3F5D45"], accent: "#3F5D45" },
  Denim: { icon: "tshirt-crew-outline", tones: ["#D7E0E8", "#2F4A66"], accent: "#2F4A66" },
  "T-shirts": { icon: "tshirt-crew", tones: ["#F1E4C9", "#C08A34"], accent: "#C08A34" },
  Sport: { icon: "shoe-sneaker", tones: ["#DCE3EA", "#33506B"], accent: "#33506B" },
  Manteaux: { icon: "hanger", tones: ["#E7DED0", "#4A3A22"], accent: "#4A3A22" },
  Tailleurs: { icon: "tie", tones: ["#DEE1E6", "#233047"], accent: "#233047" },
  Accessoires: { icon: "necklace", tones: ["#EDE6D6", "#9C7A3C"], accent: "#9C7A3C" },
};

const DEFAULT_VISUAL: CategoryVisual = {
  icon: "hanger",
  tones: ["#E9E3D6", "#CBBFA6"],
  accent: "#8A8378",
};

export function categoryVisual(category: string): CategoryVisual {
  return CATEGORY_VISUALS[category] ?? DEFAULT_VISUAL;
}
