import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { PlaceholderArt } from "./PlaceholderArt";
import { brands } from "../data/brands";
import { BRAND_EDITORIAL_IMAGES } from "../lib/editorialImages";

export function BrandEditorial() {
  return (
    <View className="gap-16 md:gap-24">
      {brands.map((brand, i) => {
        const reverse = i % 2 === 1;
        const images = BRAND_EDITORIAL_IMAGES[brand.slug];
        return (
          <View
            key={brand.slug}
            className={`flex-col ${reverse ? "md:flex-row-reverse" : "md:flex-row"} items-start gap-8 md:gap-14`}
          >
            <View className="w-full md:w-1/2 aspect-[3/4] bg-cream" style={{ overflow: "visible" }}>
              <PlaceholderArt
                category={brand.categories[0]}
                tone={i}
                image={images?.main}
                className="flex-1"
              />
              {(images?.inset || brand.categories[1]) && (
                <View
                  className="bg-paper"
                  style={{
                    position: "absolute",
                    [reverse ? "left" : "right"]: -24,
                    bottom: -28,
                    width: "42%",
                    aspectRatio: 3 / 4,
                    padding: 6,
                  }}
                >
                  <PlaceholderArt
                    category={brand.categories[1] ?? brand.categories[0]}
                    tone={i + 2}
                    image={images?.inset}
                    className="flex-1"
                  />
                </View>
              )}
            </View>
            <View className="w-full md:w-1/2 justify-center gap-4 py-2">
              <Text
                className="font-sans-medium text-[11px] uppercase tracking-widest2"
                style={{ color: brand.accent }}
              >
                {brand.tagline}
              </Text>
              <Text className="font-display text-[30px] md:text-[38px] text-ink leading-tight">
                {brand.name}
              </Text>
              <Text className="font-sans text-[14px] leading-6 text-stone max-w-[440px]">
                {brand.description}
              </Text>
              <Link href={`/brand/${brand.slug}`} asChild>
                <Pressable className="flex-row items-center gap-2 mt-2 self-start" accessibilityRole="link">
                  <Text
                    className="font-sans-medium text-[12px] uppercase tracking-wide"
                    style={{ color: brand.accent }}
                  >
                    Découvrir {brand.shortName}
                  </Text>
                  <Feather name="arrow-right" size={13} color={brand.accent} />
                </Pressable>
              </Link>
            </View>
          </View>
        );
      })}
    </View>
  );
}
