import { useState } from "react";
import { View, Text, Pressable, TextInput } from "react-native";
import { Link, router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Container } from "./ui";
import { searchProducts } from "../lib/search";
import { getBrand } from "../data/brands";
import { formatMAD } from "../lib/format";
import { PlaceholderArt } from "./PlaceholderArt";

const RESULTS_PREVIEW = 6;

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const results = searchProducts(query);
  const preview = results.slice(0, RESULTS_PREVIEW);

  const goToFullResults = () => {
    if (!query.trim()) return;
    onClose();
    router.push(`/recherche?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      <Pressable
        style={{ position: "fixed" as any, top: 76, left: 0, right: 0, bottom: 0, zIndex: 40 }}
        onPress={onClose}
        accessibilityLabel="Fermer la recherche"
      />
      <View className="absolute top-[76px] left-0 right-0 bg-paper border-b border-line z-50">
        <Container className="py-8 gap-6">
          <View className="flex-row items-center gap-3 border-b border-line pb-3">
            <Feather name="search" size={18} color="#8A8378" />
            <TextInput
              autoFocus
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={goToFullResults}
              placeholder="Rechercher un produit, une marque, une catégorie…"
              placeholderTextColor="#8A8378"
              className="flex-1 font-sans text-[15px] text-ink"
              style={{ paddingVertical: 6 }}
              returnKeyType="search"
            />
            <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Fermer">
              <Feather name="x" size={18} color="#14110F" />
            </Pressable>
          </View>

          {query.trim().length === 0 ? (
            <Text className="font-sans text-[13px] text-stone">
              Essayez « robe », « jean » ou le nom d'une marque.
            </Text>
          ) : preview.length === 0 ? (
            <Text className="font-sans text-[13px] text-stone">
              Aucun résultat pour « {query} ».
            </Text>
          ) : (
            <View className="gap-5">
              <View className="flex-row flex-wrap gap-x-8 gap-y-6">
                {preview.map((product) => {
                  const brand = getBrand(product.brand);
                  return (
                    <Link
                      key={product.id}
                      href={`/brand/${product.brand}/product/${product.id}`}
                      asChild
                    >
                      <Pressable
                        onPress={onClose}
                        accessibilityRole="link"
                        className="flex-row items-center gap-3"
                        style={{ width: 260 }}
                      >
                        <View style={{ width: 52, height: 68 }} className="bg-cream">
                          <PlaceholderArt
                            category={product.category}
                            tone={product.tone}
                            compact
                            className="flex-1"
                          />
                        </View>
                        <View className="flex-1">
                          <Text className="font-sans text-[10px] uppercase tracking-wide text-stone">
                            {brand?.shortName}
                          </Text>
                          <Text
                            className="font-sans-medium text-[13px] text-ink"
                            numberOfLines={1}
                          >
                            {product.name}
                          </Text>
                          <Text className="font-sans text-[12px] text-stone">
                            {formatMAD(product.price)}
                          </Text>
                        </View>
                      </Pressable>
                    </Link>
                  );
                })}
              </View>

              {results.length > RESULTS_PREVIEW && (
                <Pressable
                  onPress={goToFullResults}
                  accessibilityRole="button"
                  className="flex-row items-center gap-2"
                >
                  <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                    Voir tous les résultats ({results.length})
                  </Text>
                  <Feather name="arrow-right" size={13} color="#14110F" />
                </Pressable>
              )}
            </View>
          )}
        </Container>
      </View>
    </>
  );
}
