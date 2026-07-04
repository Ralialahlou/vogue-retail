import { useMemo, useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import { JsonLd } from "../components/JsonLd";
import { Container, Eyebrow, Rule, Heading } from "../components/ui";
import { stores, Store } from "../data/stores";
import { getBrand, brands, BrandSlug } from "../data/brands";
import { buildMetadata } from "../lib/seo";
import { storeListSchema, breadcrumbSchema } from "../lib/schema";

const BOUTIQUES_TITLE = "Nos boutiques au Maroc";
const BOUTIQUES_DESCRIPTION =
  "Retrouvez les boutiques Women's Secret, Cortefiel, Springfield et Pedro del Hierro à Casablanca, Rabat, Marrakech, Tanger, Fès et Agadir.";

export function generateMetadata() {
  return buildMetadata({
    title: BOUTIQUES_TITLE,
    description: BOUTIQUES_DESCRIPTION,
    path: "/boutiques",
  });
}

export default function Boutiques() {
  const [selectedBrand, setSelectedBrand] = useState<BrandSlug | null>(null);

  const filteredStores = useMemo(
    () => (selectedBrand ? stores.filter((s) => s.brands.includes(selectedBrand)) : stores),
    [selectedBrand]
  );

  const cities = Array.from(new Set(filteredStores.map((s) => s.city)));
  const casablanca = cities.filter((c) => c === "Casablanca");
  const otherCities = cities.filter((c) => c !== "Casablanca").sort();
  const orderedCities = [...casablanca, ...otherCities];

  return (
    <Screen>
      <PageHead
        title={BOUTIQUES_TITLE}
        description={BOUTIQUES_DESCRIPTION}
        path="/boutiques"
      />
      <JsonLd data={storeListSchema(stores)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Boutiques", path: "/boutiques" },
        ])}
      />

      <Container className="pt-16 md:pt-24 pb-14">
        <Eyebrow>Points de vente</Eyebrow>
        <Heading level={1} className="font-display text-[36px] md:text-[48px] text-ink mt-4 max-w-[680px]">
          Nos boutiques partout au Maroc
        </Heading>
        <Text className="font-sans text-[14px] leading-6 text-stone mt-5 max-w-[520px]">
          {filteredStores.length} boutique{filteredStores.length > 1 ? "s" : ""} réparties dans{" "}
          {cities.length} ville{cities.length > 1 ? "s" : ""}. La disponibilité des articles est
          mise à jour chaque jour, boutique par boutique — particulièrement utile pour nos points
          de vente hors Casablanca.
        </Text>
      </Container>

      <Container className="pb-10">
        <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-stone mb-3">
          Filtrer par marque
        </Text>
        <View className="flex-row flex-wrap gap-2.5">
          <Pressable
            onPress={() => setSelectedBrand(null)}
            accessibilityRole="radio"
            accessibilityState={{ checked: selectedBrand === null }}
            className={`px-4 py-2 border ${selectedBrand === null ? "bg-ink border-ink" : "border-line"}`}
          >
            <Text
              className={`font-sans-medium text-[12px] uppercase tracking-wide ${
                selectedBrand === null ? "text-paper" : "text-ink"
              }`}
            >
              Toutes les marques
            </Text>
          </Pressable>
          {brands.map((b) => {
            const active = selectedBrand === b.slug;
            return (
              <Pressable
                key={b.slug}
                onPress={() => setSelectedBrand(active ? null : b.slug)}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
                className="px-4 py-2 border"
                style={{ borderColor: active ? b.accent : "#DEDACE", backgroundColor: active ? b.accent : "transparent" }}
              >
                <Text
                  className={`font-sans-medium text-[12px] uppercase tracking-wide ${
                    active ? "text-paper" : "text-ink"
                  }`}
                >
                  {b.shortName}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Container>

      <Rule />

      <Container className="py-14 gap-14">
        {orderedCities.length > 0 ? (
          orderedCities.map((city) => (
            <View key={city} className="gap-6">
              <Heading level={2} className="font-display text-[22px] text-ink">
                {city}
              </Heading>
              <View className="flex-row flex-wrap -mx-3">
                {filteredStores
                  .filter((s) => s.city === city)
                  .map((store) => (
                    <View key={store.id} className="w-full md:w-1/2 lg:w-1/3 px-3 mb-6">
                      <StoreCard store={store} />
                    </View>
                  ))}
              </View>
            </View>
          ))
        ) : (
          <View className="py-16 items-center">
            <Text className="font-sans text-[14px] text-stone">
              Aucune boutique ne propose cette marque pour le moment.
            </Text>
          </View>
        )}
      </Container>
    </Screen>
  );
}

function StoreCard({ store }: { store: Store }) {
  return (
    <View className="border border-line p-5 gap-3 h-full">
      <Text className="font-sans-medium text-[14px] text-ink">{store.name}</Text>

      <View className="gap-1.5">
        <View className="flex-row items-start gap-2">
          <Feather name="map-pin" size={13} color="#8A8378" style={{ marginTop: 2 }} />
          <Text className="font-sans text-[12px] text-stone flex-1">{store.address}</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <Feather name="clock" size={13} color="#8A8378" />
          <Text className="font-sans text-[12px] text-stone">{store.hours}</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <Feather name="phone" size={13} color="#8A8378" />
          <Text className="font-sans text-[12px] text-stone">{store.phone}</Text>
        </View>
      </View>

      <View className="flex-row flex-wrap gap-1.5 mt-1">
        {store.brands.map((slug) => {
          const brand = getBrand(slug);
          if (!brand) return null;
          return (
            <View key={slug} className="border border-line px-2 py-1">
              <Text className="font-sans text-[10px] uppercase tracking-wide text-ink">
                {brand.shortName}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}
