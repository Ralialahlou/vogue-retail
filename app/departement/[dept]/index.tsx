import { useMemo, useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "../../../components/Screen";
import { PageHead } from "../../../components/PageHead";
import { JsonLd } from "../../../components/JsonLd";
import { Container, Eyebrow, Rule, Heading } from "../../../components/ui";
import { ProductGrid } from "../../../components/ProductGrid";
import { FilterSidebar } from "../../../components/FilterSidebar";
import { departments, getDepartment } from "../../../data/departments";
import { productsForDepartment, categoriesForDepartment } from "../../../data/products";
import { buildMetadata, departmentSeo } from "../../../lib/seo";
import { breadcrumbSchema } from "../../../lib/schema";
import { FilterState, DEFAULT_FILTERS, applyFilters } from "../../../lib/filters";
import { categoryVisual } from "../../../lib/categoryVisuals";

export function generateStaticParams() {
  return departments.map((d) => ({ dept: d.slug }));
}

export function generateMetadata(_request: unknown, params: { dept?: string }) {
  const department = getDepartment(params.dept ?? "");
  if (!department) return null;
  return buildMetadata(departmentSeo(department));
}

export default function DepartmentCatalog() {
  const { dept, category } = useLocalSearchParams<{ dept: string; category?: string }>();
  const department = getDepartment(dept);
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    category: category ?? null,
  });

  const allProducts = useMemo(
    () => (department ? productsForDepartment(department.slug) : []),
    [department]
  );
  const filtered = useMemo(() => applyFilters(allProducts, filters), [allProducts, filters]);
  const categories = useMemo(
    () => (department ? categoriesForDepartment(department.slug) : []),
    [department]
  );

  if (!department) {
    return (
      <Screen>
        <PageHead
          title="Rayon introuvable"
          description="Ce rayon n'existe pas ou n'est plus disponible."
          path="/404"
        />
        <Container className="py-24">
          <Text className="font-display text-[24px] text-ink">Rayon introuvable</Text>
          <Link href="/" className="mt-4 font-sans text-[13px] text-stone underline">
            Retour à l'accueil
          </Link>
        </Container>
      </Screen>
    );
  }

  return (
    <Screen>
      <PageHead {...departmentSeo(department)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: department.label, path: `/departement/${department.slug}` },
        ])}
      />

      <Container className="pt-14 pb-10 items-center">
        <Eyebrow>Toutes les marques</Eyebrow>
        <Heading level={1} className="font-display text-[36px] md:text-[48px] text-ink mt-3">
          {department.label}
        </Heading>
        {allProducts.length > 0 && (
          <Text className="font-sans text-[14px] text-stone text-center max-w-[480px] mt-3">
            Women'secret, Cortefiel, Springfield et Pedro del Hierro réunies au même endroit.
          </Text>
        )}
      </Container>

      {allProducts.length === 0 ? (
        <Container className="py-24 items-center gap-3">
          <Text className="font-display text-[24px] text-ink">Bientôt disponible</Text>
          <Text className="font-sans text-[14px] text-stone text-center max-w-[420px]">
            La collection {department.label} arrive prochainement sur Vogue Retail.
          </Text>
        </Container>
      ) : (
        <>
          <Container className="pb-10">
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row gap-3">
                {categories.map((cat) => {
                  const visual = categoryVisual(cat);
                  const active = filters.category === cat;
                  return (
                    <Pressable
                      key={cat}
                      onPress={() =>
                        setFilters((f) => ({
                          ...f,
                          category: f.category === cat ? null : cat,
                          subcategory: null,
                        }))
                      }
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      className={`items-center gap-2 px-5 py-4 border ${
                        active ? "border-ink" : "border-line"
                      }`}
                      style={{ minWidth: 96 }}
                    >
                      <View
                        className="w-11 h-11 rounded-full items-center justify-center"
                        style={{ backgroundColor: `${visual.accent}1F` }}
                      >
                        <MaterialCommunityIcons name={visual.icon} size={20} color={visual.accent} />
                      </View>
                      <Text
                        className={`font-sans text-[12px] text-center ${active ? "text-ink" : "text-stone"}`}
                      >
                        {cat}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>
          </Container>

          <Rule />

          <Container className="py-10">
            <View className="flex-col md:flex-row gap-10 md:gap-14">
              <FilterSidebar allProducts={allProducts} filters={filters} onChange={setFilters} />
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
        </>
      )}
    </Screen>
  );
}
