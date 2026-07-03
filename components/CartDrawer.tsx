import { useEffect, useRef } from "react";
import { Animated, View, Text, Pressable, ScrollView, TextInput } from "react-native";
import { Link, router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useCart, CartLine } from "../context/CartContext";
import { getProduct } from "../data/products";
import { getBrand } from "../data/brands";
import { PlaceholderArt } from "./PlaceholderArt";
import { formatMAD } from "../lib/format";
import { Rule } from "./ui";

const DRAWER_WIDTH = 420;

export function CartDrawer() {
  const cart = useCart();
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: cart.isOpen ? 1 : 0,
      duration: 260,
      useNativeDriver: true,
    }).start();
  }, [cart.isOpen, progress]);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [DRAWER_WIDTH, 0],
  });
  const scrimOpacity = progress.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });

  return (
    <View
      pointerEvents={cart.isOpen ? "auto" : "none"}
      style={{ position: "fixed" as any, top: 0, left: 0, right: 0, bottom: 0, zIndex: 100 }}
    >
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(20,17,15,0.5)",
          opacity: scrimOpacity,
        }}
      >
        <Pressable
          style={{ flex: 1 }}
          onPress={cart.closeCart}
          accessibilityLabel="Fermer le panier"
        />
      </Animated.View>

      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: DRAWER_WIDTH,
          maxWidth: "100%",
          backgroundColor: "#F7F5F1",
          transform: [{ translateX }],
        }}
      >
        <View className="flex-row items-center justify-between px-5 h-[76px] border-b border-line">
          <Text className="font-display text-[20px] text-ink">
            Votre panier {cart.itemCount > 0 ? `(${cart.itemCount})` : ""}
          </Text>
          <Pressable
            onPress={cart.closeCart}
            accessibilityRole="button"
            accessibilityLabel="Fermer le panier"
            hitSlop={8}
          >
            <Feather name="x" size={22} color="#14110F" />
          </Pressable>
        </View>

        {cart.lines.length === 0 ? (
          <View className="flex-1 items-center justify-center px-8 gap-3">
            <Feather name="shopping-bag" size={28} color="#8A8378" />
            <Text className="font-sans text-[14px] text-stone text-center">
              Votre panier est vide.
            </Text>
            <Pressable onPress={cart.closeCart} accessibilityRole="button">
              <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink underline">
                Continuer mes achats
              </Text>
            </Pressable>
          </View>
        ) : (
          <>
            <ScrollView className="flex-1" contentContainerStyle={{ padding: 20, gap: 20 }}>
              {cart.lines.map((line) => (
                <CartLineRow key={line.lineId} line={line} />
              ))}

              <Rule />

              <View className="gap-3">
                <Pressable
                  onPress={() => cart.setGiftWrap(!cart.giftWrap)}
                  className="flex-row items-center gap-2.5"
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: cart.giftWrap }}
                >
                  <View
                    className={`w-5 h-5 border items-center justify-center ${
                      cart.giftWrap ? "bg-ink border-ink" : "border-line"
                    }`}
                  >
                    {cart.giftWrap && <Feather name="check" size={13} color="#F7F5F1" />}
                  </View>
                  <Text className="font-sans-medium text-[13px] text-ink">
                    Emballage cadeau
                  </Text>
                </Pressable>
                {cart.giftWrap && (
                  <TextInput
                    value={cart.giftMessage}
                    onChangeText={cart.setGiftMessage}
                    placeholder="Votre message (optionnel)"
                    placeholderTextColor="#8A8378"
                    multiline
                    numberOfLines={3}
                    className="border border-line px-3 py-2 font-sans text-[13px] text-ink"
                    style={{ minHeight: 70, textAlignVertical: "top" }}
                  />
                )}
              </View>
            </ScrollView>

            <View className="border-t border-line px-5 py-5 gap-4">
              <View className="flex-row items-center justify-between">
                <Text className="font-sans-medium text-[13px] text-ink">Sous-total</Text>
                <Text
                  className="font-sans-medium text-[15px] text-ink"
                  style={{ fontVariant: ["tabular-nums"] }}
                >
                  {formatMAD(cart.subtotal)}
                </Text>
              </View>
              <Text className="font-sans text-[11px] text-stone">
                Livraison et taxes calculées à l'étape suivante.
              </Text>
              <Pressable
                onPress={() => {
                  cart.closeCart();
                  router.push("/checkout");
                }}
                className="h-14 items-center justify-center bg-ink"
                accessibilityRole="button"
              >
                <Text className="font-sans-medium text-[13px] uppercase tracking-wide text-paper">
                  Passer commande
                </Text>
              </Pressable>
            </View>
          </>
        )}
      </Animated.View>
    </View>
  );
}

function CartLineRow({ line }: { line: CartLine }) {
  const cart = useCart();
  const product = getProduct(line.productId);
  if (!product) return null;
  const brand = getBrand(product.brand);

  return (
    <View className="flex-row gap-3">
      <Link href={`/brand/${product.brand}/product/${product.id}`} asChild>
        <Pressable onPress={cart.closeCart} accessibilityRole="link">
          <View style={{ width: 84, height: 112 }} className="bg-cream">
            <PlaceholderArt category={product.category} tone={product.tone} className="flex-1" />
          </View>
        </Pressable>
      </Link>

      <View className="flex-1 gap-1">
        <Text className="font-sans text-[10px] uppercase tracking-wide text-stone">
          {brand?.shortName}
        </Text>
        <Text className="font-sans-medium text-[13px] text-ink" numberOfLines={2}>
          {product.name}
        </Text>
        <Text className="font-sans text-[12px] text-stone">
          {line.color} · {line.size}
        </Text>

        <View className="flex-row items-center justify-between mt-2">
          <View className="flex-row items-center border border-line">
            <Pressable
              onPress={() => cart.setQuantity(line.lineId, line.quantity - 1)}
              className="w-7 h-7 items-center justify-center"
              accessibilityRole="button"
              accessibilityLabel="Diminuer la quantité"
              hitSlop={4}
            >
              <Feather name="minus" size={12} color="#14110F" />
            </Pressable>
            <Text className="font-sans text-[12px] text-ink w-6 text-center">
              {line.quantity}
            </Text>
            <Pressable
              onPress={() => cart.setQuantity(line.lineId, line.quantity + 1)}
              className="w-7 h-7 items-center justify-center"
              accessibilityRole="button"
              accessibilityLabel="Augmenter la quantité"
              hitSlop={4}
            >
              <Feather name="plus" size={12} color="#14110F" />
            </Pressable>
          </View>
          <Text
            className="font-sans-medium text-[13px] text-ink"
            style={{ fontVariant: ["tabular-nums"] }}
          >
            {formatMAD(product.price * line.quantity)}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={() => cart.removeLine(line.lineId)}
        accessibilityRole="button"
        accessibilityLabel="Retirer l'article"
        hitSlop={6}
      >
        <Feather name="x" size={16} color="#8A8378" />
      </Pressable>
    </View>
  );
}
