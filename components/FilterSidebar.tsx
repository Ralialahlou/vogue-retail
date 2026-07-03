import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import {
  FilterState,
  DEFAULT_FILTERS,
  SORT_OPTIONS,
  PRICE_CEILINGS,
  toggleInArray,
  computeFacets,
  groupCategories,
} from "../lib/filters";
import { Product } from "../data/products";
import { getBrand } from "../data/brands";
import { formatMAD } from "../lib/format";

interface FilterSidebarProps {
  allProducts: Product[];
  filters: FilterState;
  onChange: (next: FilterState) => void;
  /** Hide the brand facet on pages already scoped to a single brand. */
  showBrand?: boolean;
}

export function FilterSidebar({
  allProducts,
  filters,
  onChange,
  showBrand = true,
}: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const topFacets = computeFacets(allProducts);
  const categoryScoped = filters.category
    ? allProducts.filter((p) => p.category === filters.category)
    : allProducts;
  const facets = computeFacets(categoryScoped);
  const groupedCategories = groupCategories(topFacets.categories);

  const activeCount =
    filters.brands.length +
    filters.materials.length +
    filters.colors.length +
    filters.sizes.length +
    (filters.category ? 1 : 0) +
    (filters.maxPrice !== null ? 1 : 0);

  const hasAnyFilter = activeCount > 0 || filters.sort !== "nouveautes";

  return (
    <View className="w-full md:w-[240px] md:shrink-0">
      <Pressable
        onPress={() => setMobileOpen((v) => !v)}
        className="md:hidden flex-row items-center justify-between border border-line px-4 py-3 mb-4"
        accessibilityRole="button"
        accessibilityState={{ expanded: mobileOpen }}
      >
        <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
          Filtres & tri{activeCount > 0 ? ` (${activeCount})` : ""}
        </Text>
        <Feather name={mobileOpen ? "chevron-up" : "chevron-down"} size={14} color="#14110F" />
      </Pressable>

      <View
        className={`${mobileOpen ? "flex" : "hidden"} md:flex gap-8`}
        style={{ position: "sticky" as any, top: 96 }}
      >
        {hasAnyFilter && (
          <Pressable onPress={() => onChange(DEFAULT_FILTERS)} accessibilityRole="button">
            <Text className="font-sans text-[12px] text-stone underline">
              Réinitialiser les filtres
            </Text>
          </Pressable>
        )}

        <Section title="Trier par">
          {SORT_OPTIONS.map((opt) => (
            <RadioRow
              key={opt.key}
              label={opt.label}
              selected={filters.sort === opt.key}
              onPress={() => onChange({ ...filters, sort: opt.key })}
            />
          ))}
        </Section>

        {showBrand && topFacets.brands.length > 1 && (
          <Section title="Marque">
            {topFacets.brands.map((slug) => {
              const brand = getBrand(slug);
              if (!brand) return null;
              return (
                <CheckRow
                  key={slug}
                  label={brand.shortName}
                  selected={filters.brands.includes(slug)}
                  onPress={() => onChange({ ...filters, brands: toggleInArray(filters.brands, slug) })}
                />
              );
            })}
          </Section>
        )}

        {topFacets.categories.length > 1 && (
          <Section title="Catégorie">
            <RadioRow
              label="Tout"
              selected={filters.category === null}
              onPress={() => onChange({ ...filters, category: null, subcategory: null })}
            />
            {groupedCategories.map(({ group, categories }) => (
              <View key={group} className="mt-2 gap-1">
                {groupedCategories.length > 1 && (
                  <Text className="font-sans-medium text-[10px] uppercase tracking-widest2 text-stone mt-1 mb-0.5">
                    {group}
                  </Text>
                )}
                {categories.map((cat) => (
                  <RadioRow
                    key={cat}
                    label={cat}
                    selected={filters.category === cat}
                    onPress={() =>
                      onChange({
                        ...filters,
                        category: filters.category === cat ? null : cat,
                        subcategory: null,
                      })
                    }
                  />
                ))}
              </View>
            ))}
          </Section>
        )}

        {filters.category && facets.subcategories.length > 1 && (
          <Section title="Sous-catégorie">
            {facets.subcategories.map((sub) => (
              <RadioRow
                key={sub}
                label={sub}
                selected={filters.subcategory === sub}
                onPress={() =>
                  onChange({ ...filters, subcategory: filters.subcategory === sub ? null : sub })
                }
              />
            ))}
          </Section>
        )}

        {facets.maxPrice > 0 && (
          <Section title="Prix">
            <RadioRow
              label="Tous les prix"
              selected={filters.maxPrice === null}
              onPress={() => onChange({ ...filters, maxPrice: null })}
            />
            {PRICE_CEILINGS.filter((c) => c < facets.maxPrice).map((ceiling) => (
              <RadioRow
                key={ceiling}
                label={`Jusqu'à ${formatMAD(ceiling)}`}
                selected={filters.maxPrice === ceiling}
                onPress={() => onChange({ ...filters, maxPrice: ceiling })}
              />
            ))}
          </Section>
        )}

        {facets.materials.length > 1 && (
          <Section title="Matière">
            {facets.materials.map((m) => (
              <CheckRow
                key={m}
                label={m}
                selected={filters.materials.includes(m)}
                onPress={() => onChange({ ...filters, materials: toggleInArray(filters.materials, m) })}
              />
            ))}
          </Section>
        )}

        {facets.colors.length > 1 && (
          <Section title="Couleur">
            {facets.colors.map((c) => (
              <CheckRow
                key={c.name}
                label={c.name}
                swatch={c.hex}
                selected={filters.colors.includes(c.name)}
                onPress={() => onChange({ ...filters, colors: toggleInArray(filters.colors, c.name) })}
              />
            ))}
          </Section>
        )}

        {facets.sizes.length > 1 && (
          <Section title="Taille">
            <View className="flex-row flex-wrap gap-2">
              {facets.sizes.map((s) => (
                <Pressable
                  key={s}
                  onPress={() => onChange({ ...filters, sizes: toggleInArray(filters.sizes, s) })}
                  className={`px-2.5 py-1.5 border ${
                    filters.sizes.includes(s) ? "bg-ink border-ink" : "border-line"
                  }`}
                >
                  <Text
                    className={`font-sans text-[12px] ${
                      filters.sizes.includes(s) ? "text-paper" : "text-ink"
                    }`}
                  >
                    {s}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Section>
        )}
      </View>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="gap-2.5 pb-8 border-b border-line">
      <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-ink">
        {title}
      </Text>
      <View className="gap-0.5">{children}</View>
    </View>
  );
}

function RadioRow({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-2.5 py-1.5"
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
    >
      <View
        className={`w-3.5 h-3.5 rounded-full border items-center justify-center ${
          selected ? "border-ink" : "border-line"
        }`}
      >
        {selected && <View className="w-1.5 h-1.5 rounded-full bg-ink" />}
      </View>
      <Text className={`font-sans text-[13px] ${selected ? "text-ink" : "text-stone"}`}>
        {label}
      </Text>
    </Pressable>
  );
}

function CheckRow({
  label,
  selected,
  onPress,
  swatch,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  swatch?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-2.5 py-1.5"
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
    >
      <View
        className={`w-3.5 h-3.5 border items-center justify-center ${
          selected ? "bg-ink border-ink" : "border-line"
        }`}
      >
        {selected && <Feather name="check" size={9} color="#F7F5F1" />}
      </View>
      {swatch && (
        <View
          style={{ backgroundColor: swatch }}
          className="w-3.5 h-3.5 rounded-full border border-line"
        />
      )}
      <Text className={`font-sans text-[13px] ${selected ? "text-ink" : "text-stone"}`}>
        {label}
      </Text>
    </Pressable>
  );
}
