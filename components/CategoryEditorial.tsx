import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { PlaceholderArt } from "./PlaceholderArt";
import { categoryVisual } from "../lib/categoryVisuals";

const FEATURED_CATEGORIES = [
  { label: "Robes", tone: 0 },
  { label: "Denim", tone: 1 },
  { label: "Chemises", tone: 2 },
  { label: "Sport", tone: 3 },
];

export function CategoryEditorial() {
  return (
    <View className="flex-row flex-wrap gap-4 md:gap-5">
      {FEATURED_CATEGORIES.map((item) => {
        const visual = categoryVisual(item.label);
        return (
          <Link key={item.label} href={`/recherche?q=${encodeURIComponent(item.label)}`} asChild>
            <Pressable
              className="flex-1 aspect-[3/4] bg-cream"
              style={{ minWidth: 150 }}
              accessibilityRole="link"
            >
              <PlaceholderArt category={item.label} tone={item.tone} className="flex-1" />
              <View
                style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}
                className="p-4 flex-row items-center justify-between"
                pointerEvents="none"
              >
                <Text className="font-display text-[19px] text-ink">{item.label}</Text>
                <View
                  className="w-8 h-8 rounded-full items-center justify-center bg-paper"
                >
                  <MaterialCommunityIcons name={visual.icon} size={15} color={visual.accent} />
                </View>
              </View>
            </Pressable>
          </Link>
        );
      })}
    </View>
  );
}
