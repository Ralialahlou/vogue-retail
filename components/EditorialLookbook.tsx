import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { PlaceholderArt } from "./PlaceholderArt";
import { getProduct } from "../data/products";
import { getBrand } from "../data/brands";
import { formatMAD } from "../lib/format";

const EDIT_PRODUCT_IDS = ["pdh-01", "cf-01", "sf-01", "ws-01"];

export function EditorialLookbook() {
  const picks = EDIT_PRODUCT_IDS.map((id) => getProduct(id)).filter(
    (p): p is NonNullable<typeof p> => !!p
  );

  return (
    <View>
      <View className="w-full h-[420px] md:h-[560px] bg-cream">
        <PlaceholderArt category="Manteaux" tone={2} className="flex-1" />
        <View
          style={{ position: "absolute", left: 0, right: 0, bottom: 0, top: 0 }}
          className="px-6 md:px-16 justify-end pb-14 md:pb-16"
          pointerEvents="box-none"
        >
          <View style={{ maxWidth: 560 }}>
            <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-paper/80">
              La sélection de la rédaction
            </Text>
            <Text className="font-display text-[36px] md:text-[54px] text-paper mt-3 leading-tight">
              L'art de la saison
            </Text>
            <Text className="font-sans text-[14px] md:text-[15px] text-paper/85 mt-4 max-w-[440px] leading-6">
              Quatre maisons, une même exigence : la rédaction Vogue Retail a choisi une pièce
              signature chez chacune, pour composer un vestiaire qui traverse la saison sans
              effort.
            </Text>
          </View>
        </View>
      </View>

      <View className="flex-row flex-wrap md:flex-nowrap">
        {picks.map((product) => {
          const brand = getBrand(product.brand);
          return (
            <Link
              key={product.id}
              href={`/brand/${product.brand}/product/${product.id}`}
              asChild
            >
              <Pressable
                className="flex-1 flex-row items-center gap-3 px-5 md:px-6 py-5 border-t border-r border-line"
                style={{ minWidth: "50%" }}
                accessibilityRole="link"
              >
                <View style={{ width: 52, height: 68 }} className="bg-cream shrink-0">
                  <PlaceholderArt category={product.category} tone={product.tone} className="flex-1" />
                </View>
                <View className="flex-1">
                  <Text className="font-sans text-[10px] uppercase tracking-wide text-stone">
                    {brand?.shortName}
                  </Text>
                  <Text className="font-sans-medium text-[12px] text-ink" numberOfLines={1}>
                    {product.name}
                  </Text>
                  <Text
                    className="font-sans text-[12px] text-stone mt-0.5"
                    style={{ fontVariant: ["tabular-nums"] }}
                  >
                    {formatMAD(product.price)}
                  </Text>
                </View>
                <Feather name="arrow-up-right" size={14} color="#8A8378" />
              </Pressable>
            </Link>
          );
        })}
      </View>
    </View>
  );
}
