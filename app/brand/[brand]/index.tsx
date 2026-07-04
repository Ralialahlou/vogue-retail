import { useMemo, useState } from "react";
import { View, Text, Image, Pressable } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { Screen } from "../../../components/Screen";
import { PageHead } from "../../../components/PageHead";
import { JsonLd } from "../../../components/JsonLd";
import { Container, Heading, VisuallyHidden } from "../../../components/ui";
import { ProductGrid } from "../../../components/ProductGrid";
import { FilterSidebar } from "../../../components/FilterSidebar";
import { getBrand } from "../../../data/brands";
import { productsForBrand } from "../../../data/products";
import { buildMetadata, brandSeo } from "../../../lib/seo";
import { breadcrumbSchema } from "../../../lib/schema";
import { FilterState, DEFAULT_FILTERS, applyFilters } from "../../../lib/filters";

export function generateMetadata(_request: unknown, params: { brand?: string }) {
  const brand = getBrand(params.brand ?? "");
  if (!brand) return null;
  return buildMetadata(brandSeo(brand));
}

export default function BrandCatalog() {
  const { brand: brandSlug } = useLocalSearchParams<{ brand: string }>();
  const brand = getBrand(brandSlug);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedSubBrand, setSelectedSubBrand] = useState<string | null>(null);

  const brandProducts = useMemo(() => (brand ? productsForBrand(brand.slug) : []), [brand]);
  const allProducts = useMemo(
    () =>
      selectedSubBrand
        ? brandProducts.filter((p) => p.subBrand === selectedSubBrand)
        : brandProducts,
    [brandProducts, selectedSubBrand]
  );
  const filtered = useMemo(() => applyFilters(allProducts, filters), [allProducts, filters]);

  if (!brand) {
    return (
      <Screen>
        <PageHead
          title="Marque introuvable"
          description="Cette marque n'existe pas ou n'est plus disponible."
          path="/404"
        />
        <Container className="py-24">
          <Text className="font-display text-[24px] text-ink">Marque introuvable</Text>
          <Link href="/" className="mt-4 font-sans text-[13px] text-stone underline">
            Retour à l'accueil
          </Link>
        </Container>
      </Screen>
    );
  }

  return (
    <Screen>
      <PageHead {...brandSeo(brand)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: brand.shortName, path: `/brand/${brand.slug}` },
        ])}
      />

      <Container className="pt-14 pb-10 items-center">
        <VisuallyHidden>
          <Heading level={1}>{brand.name} — Collection</Heading>
        </VisuallyHidden>
        <Image
          source={brand.logo}
          resizeMode="contain"
          style={{ width: 220, height: 40, marginBottom: 20 }}
          accessibilityLabel={brand.name}
        />
        <Text className="font-sans text-[14px] text-stone text-center max-w-[480px]">
          {brand.description}
        </Text>
      </Container>

      <View style={{ height: 2, backgroundColor: brand.accent }} />

      {brand.subBrands && (
        <Container className="pt-10">
          <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-stone mb-4 text-center">
            Nos maisons
          </Text>
          <View className="flex-row flex-wrap justify-center gap-3">
            <Pressable
              onPress={() => setSelectedSubBrand(null)}
              accessibilityRole="radio"
              accessibilityState={{ checked: selectedSubBrand === null }}
              className={`px-5 py-3 border ${
                selectedSubBrand === null ? "border-ink" : "border-line"
              }`}
            >
              <Text
                className={`font-sans-medium text-[12px] uppercase tracking-wide ${
                  selectedSubBrand === null ? "text-ink" : "text-stone"
                }`}
              >
                Toutes
              </Text>
            </Pressable>
            {brand.subBrands.map((sub) => {
              const active = selectedSubBrand === sub.slug;
              return (
                <Pressable
                  key={sub.slug}
                  onPress={() => setSelectedSubBrand(active ? null : sub.slug)}
                  accessibilityRole="radio"
                  accessibilityLabel={sub.name}
                  accessibilityState={{ checked: active }}
                  className={`px-6 items-center justify-center border ${
                    active ? "border-ink" : "border-line"
                  }`}
                  style={{ height: 52 }}
                >
                  <Image
                    source={sub.logo}
                    resizeMode="contain"
                    style={{ width: 88, height: 24, opacity: active ? 1 : 0.55 }}
                    accessibilityLabel={sub.name}
                  />
                </Pressable>
              );
            })}
          </View>
        </Container>
      )}

      <Container className="py-10">
        <View className="flex-col md:flex-row gap-10 md:gap-14">
          <FilterSidebar
            allProducts={allProducts}
            filters={filters}
            onChange={setFilters}
            showBrand={false}
          />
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
