import { useMemo, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { View, Text } from "react-native";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import { Container, Eyebrow, Heading } from "../components/ui";
import { ProductGrid } from "../components/ProductGrid";
import { FilterSidebar } from "../components/FilterSidebar";
import { searchProducts } from "../lib/search";
import { buildMetadata } from "../lib/seo";
import { FilterState, DEFAULT_FILTERS, applyFilters } from "../lib/filters";

export function generateMetadata() {
  return {
    ...buildMetadata({
      title: "Recherche",
      description: "Recherchez un produit, une marque ou une catégorie sur Vogue Retail.",
      path: "/recherche",
    }),
    robots: { index: false, follow: true },
  };
}

export default function Recherche() {
  const { q } = useLocalSearchParams<{ q?: string }>();
  const query = q ?? "";
  const results = useMemo(() => searchProducts(query), [query]);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const filtered = useMemo(() => applyFilters(results, filters), [results, filters]);

  return (
    <Screen>
      <PageHead
        title={query ? `Résultats pour « ${query} »` : "Recherche"}
        description="Recherchez un produit, une marque ou une catégorie sur Vogue Retail."
        path="/recherche"
        noindex
      />

      <Container className="pt-14 pb-10">
        <Eyebrow>Recherche</Eyebrow>
        <Heading level={1} className="font-display text-[32px] md:text-[40px] text-ink mt-3">
          {query ? `« ${query} »` : "Recherche"}
        </Heading>
        <Text className="font-sans text-[14px] text-stone mt-3">
          {results.length} résultat{results.length > 1 ? "s" : ""}
        </Text>
      </Container>

      <Container className="py-10 pb-24">
        {results.length > 0 ? (
          <View className="flex-col md:flex-row gap-10 md:gap-14">
            <FilterSidebar allProducts={results} filters={filters} onChange={setFilters} />
            <View className="flex-1">
              {filtered.length > 0 ? (
                <ProductGrid products={filtered} />
              ) : (
                <View className="py-16 items-center">
                  <Text className="font-sans text-[14px] text-stone">
                    Aucun article ne correspond à ces filtres.
                  </Text>
                </View>
              )}
            </View>
          </View>
        ) : (
          <View className="py-16 items-center">
            <Text className="font-sans text-[14px] text-stone">
              Aucun résultat. Essayez un autre mot-clé.
            </Text>
          </View>
        )}
      </Container>
    </Screen>
  );
}
