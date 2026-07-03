import { View, Text, Pressable, Image } from "react-native";
import { Link } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { brands } from "../data/brands";

const PANEL_BG = ["bg-paper", "bg-cream", "bg-paper", "bg-cream"];

export function BrandRail() {
  return (
    <View className="flex-col md:flex-row w-full border-t border-line">
      {brands.map((brand, i) => (
        <Link key={brand.slug} href={`/brand/${brand.slug}`} asChild>
          <Pressable
            className={`flex-1 border-b md:border-b-0 md:border-r border-line ${PANEL_BG[i]} group`}
            accessibilityRole="link"
            accessibilityLabel={`Découvrir ${brand.name}`}
          >
            <View style={{ height: 3, backgroundColor: brand.accent }} />
            <View className="h-[417px] md:h-[557px] items-center justify-between px-8 py-10">
              <Text className="font-sans text-[11px] uppercase tracking-widest2 text-stone">
                0{i + 1}
              </Text>

              <Image
                source={brand.logo}
                resizeMode="contain"
                style={{ width: "78%", height: 44 }}
                accessibilityLabel={brand.name}
              />

              <View className="items-center gap-3">
                <Text className="font-sans text-[13px] text-stone text-center">
                  {brand.tagline}
                </Text>
                <View className="flex-row items-center gap-2">
                  <Text
                    className="font-sans-medium text-[12px] uppercase tracking-wide"
                    style={{ color: brand.accent }}
                  >
                    Découvrir
                  </Text>
                  <Feather name="arrow-right" size={14} color={brand.accent} />
                </View>
              </View>
            </View>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}
