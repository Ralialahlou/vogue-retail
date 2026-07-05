import { useEffect, useRef, useState } from "react";
import { Animated, View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Product, isProductInStock, isSizeInStock } from "../data/products";
import { getBrand } from "../data/brands";
import { PlaceholderArt } from "./PlaceholderArt";
import { formatMAD } from "../lib/format";
import { useCart } from "../context/CartContext";
import { getProductImages } from "../lib/editorialImages";

export function ProductCard({ product }: { product: Product }) {
  const brand = getBrand(product.brand);
  const image = getProductImages(product.id)?.[0];
  return (
    <View className="w-full">
      <Link href={`/brand/${product.brand}/product/${product.id}`} asChild>
        <Pressable accessibilityRole="link">
          <View className="aspect-[3/4] w-full bg-cream">
            <PlaceholderArt
              category={product.category}
              tone={product.tone}
              image={image}
              className="flex-1"
            />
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

      <QuickAddButton product={product} />
    </View>
  );
}

/** Fades + slides in on every mount — pair with a `key` that changes per state
 * so switching states (default → sizes → confirmed) always re-animates. */
function AnimateIn({ children }: { children: React.ReactNode }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 220,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  return (
    <Animated.View
      style={{
        opacity: progress,
        transform: [
          { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [6, 0] }) },
          { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.97, 1] }) },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}

function QuickAddButton({ product }: { product: Product }) {
  const cart = useCart();
  const [expanded, setExpanded] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const inStock = isProductInStock(product);

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 1800);
    return () => clearTimeout(timer);
  }, [justAdded]);

  if (!inStock) {
    return (
      <View className="mt-3 h-10 items-center justify-center border border-line bg-cream">
        <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-stone">
          Épuisé
        </Text>
      </View>
    );
  }

  if (justAdded) {
    return (
      <AnimateIn key="added">
        <View className="mt-3 h-10 flex-row items-center justify-center gap-2 bg-forest">
          <Feather name="check" size={13} color="#F7F5F1" />
          <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-paper">
            Ajouté au panier
          </Text>
        </View>
      </AnimateIn>
    );
  }

  if (expanded) {
    return (
      <AnimateIn key="sizes">
        <View className="mt-3 border border-ink">
          <View className="flex-row items-center justify-between px-3 pt-2.5">
            <Text className="font-sans-medium text-[10px] uppercase tracking-wide text-ink">
              Choisir une taille
            </Text>
            <Pressable
              onPress={(e) => {
                e.stopPropagation();
                setExpanded(false);
              }}
              accessibilityRole="button"
              accessibilityLabel="Fermer"
              hitSlop={6}
            >
              <Feather name="x" size={13} color="#8A8378" />
            </Pressable>
          </View>
          <View className="flex-row flex-wrap gap-1.5 px-3 pb-2.5 pt-2">
            {product.sizes.map((size) => {
              const available = isSizeInStock(product.id, size);
              return (
                <Pressable
                  key={size}
                  disabled={!available}
                  onPress={(e) => {
                    e.stopPropagation();
                    cart.addItem(product.id, product.colors[0].name, size);
                    setExpanded(false);
                    setJustAdded(true);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ disabled: !available }}
                  accessibilityLabel={available ? size : `${size}, épuisé`}
                  className={`min-w-[36px] px-2 py-1.5 items-center border ${
                    available ? "border-line" : "border-line bg-cream"
                  }`}
                >
                  <Text
                    className={`font-sans text-[11px] ${
                      available ? "text-ink" : "text-stone line-through"
                    }`}
                  >
                    {size}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </AnimateIn>
    );
  }

  return (
    <AnimateIn key="default">
      <Pressable
        onPress={(e) => {
          e.stopPropagation();
          setExpanded(true);
        }}
        accessibilityRole="button"
        accessibilityLabel={`Ajouter au panier : ${product.name}`}
        className="mt-3 h-10 flex-row items-center justify-center gap-2 border border-ink"
      >
        <Feather name="plus" size={13} color="#14110F" />
        <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-ink">
          Ajouter au panier
        </Text>
      </Pressable>
    </AnimateIn>
  );
}
