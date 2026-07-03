import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { Product } from "../data/products";
import { getBrand } from "../data/brands";
import { PlaceholderArt } from "./PlaceholderArt";
import { formatMAD } from "../lib/format";

export function ProductCard({ product }: { product: Product }) {
  const brand = getBrand(product.brand);
  return (
    <Link href={`/brand/${product.brand}/product/${product.id}`} asChild>
      <Pressable className="w-full group" accessibilityRole="link">
        <View className="aspect-[3/4] w-full bg-cream">
          <PlaceholderArt category={product.category} tone={product.tone} className="flex-1" />
          <View className="absolute top-3 left-3 gap-1.5">
            {product.compareAtPrice && (
              <View className="bg-brick px-2.5 py-1">
                <Text className="text-paper font-sans-medium text-[10px] uppercase tracking-wide">
                  Soldes
                </Text>
              </View>
            )}
            {product.isNew && (
              <View className="bg-ink px-2.5 py-1">
                <Text className="text-paper font-sans-medium text-[10px] uppercase tracking-wide">
                  Nouveau
                </Text>
              </View>
            )}
          </View>
          {product.isBestseller && (
            <View className="absolute top-3 right-3 bg-brass px-2.5 py-1">
              <Text className="text-paper font-sans-medium text-[10px] uppercase tracking-wide">
                Best-seller
              </Text>
            </View>
          )}
        </View>
        <View className="mt-3 gap-1">
          <Text className="font-sans text-[11px] uppercase tracking-wide text-stone">
            {brand?.shortName} · {product.category}
          </Text>
          <Text className="font-sans-medium text-[14px] text-ink" numberOfLines={2}>
            {product.name}
          </Text>
          <View className="flex-row items-center gap-2">
            <Text
              className={`font-sans-medium text-[14px] ${product.compareAtPrice ? "text-brick" : "text-ink"}`}
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {formatMAD(product.price)}
            </Text>
            {product.compareAtPrice && (
              <Text
                className="font-sans text-[12px] text-stone line-through"
                style={{ fontVariant: ["tabular-nums"] }}
              >
                {formatMAD(product.compareAtPrice)}
              </Text>
            )}
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
