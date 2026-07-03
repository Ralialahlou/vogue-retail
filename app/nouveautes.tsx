import { useMemo, useState } from "react";
import { View, Text } from "react-native";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import { JsonLd } from "../components/JsonLd";
import { Container, Eyebrow, Heading, Rule } from "../components/ui";
import { ProductGrid } from "../components/ProductGrid";
import { FilterSidebar } from "../components/FilterSidebar";
import { newArrivals } from "../data/products";
import { buildMetadata } from "../lib/seo";
import { breadcrumbSchema } from "../lib/schema";
import { FilterState, DEFAULT_FILTERS, applyFilters } from "../lib/filters";

const TITLE = "Nouveautés";
const DESCRIPTION =
  "Les derniers arrivages Women's Secret, Cortefiel, Springfield et Pedro del Hierro, réunis au même endroit sur Vogue Retail.";

export function generateMetadata() {
  return buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/nouveautes" });
}

export default function Nouveautes() {
  const arrivals = useMemo(() => newArrivals(), []);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const filtered = useMemo(() => applyFilters(arrivals, filters), [arrivals, filters]);

  return (
    <Screen>
      <PageHead title={TITLE} description={DESCRIPTION} path="/nouveautes" />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Nouveautés", path: "/nouveautes" },
        ])}
      />

      <Container className="pt-14 pb-10 items-center">
        <Eyebrow>Nouveau shipment</Eyebrow>
        <Heading level={1} className="font-display text-[36px] md:text-[48px] text-ink mt-3">
          Nouveautés
        </Heading>
      </Container>

      <Rule />

      <Container className="py-10">
        <View className="flex-col md:flex-row gap-10 md:gap-14">
          <FilterSidebar allProducts={arrivals} filters={filters} onChange={setFilters} />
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
      </Container>
    </Screen>
  );
}
