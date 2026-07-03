import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { Feather, Ionicons } from "@expo/vector-icons";
import { Screen } from "../../../../components/Screen";
import { PageHead } from "../../../../components/PageHead";
import { JsonLd } from "../../../../components/JsonLd";
import { Container, Eyebrow, Rule, Heading } from "../../../../components/ui";
import { PlaceholderArt } from "../../../../components/PlaceholderArt";
import { StoreAvailability } from "../../../../components/StoreAvailability";
import { getBrand } from "../../../../data/brands";
import { getProduct, productsForBrand } from "../../../../data/products";
import { formatMAD } from "../../../../lib/format";
import { ProductGrid } from "../../../../components/ProductGrid";
import { buildMetadata, productSeo } from "../../../../lib/seo";
import { breadcrumbSchema, productSchema } from "../../../../lib/schema";
import { useCart } from "../../../../context/CartContext";
import { useWishlist } from "../../../../context/WishlistContext";
import { crossBrandRelated } from "../../../../lib/related";
import { useToast } from "../../../../context/ToastContext";

export function generateStaticParams({ params }: { params?: { brand?: string } }) {
  const brand = getBrand(params?.brand ?? "");
  if (!brand) return [];
  return productsForBrand(brand.slug).map((p) => ({ id: p.id }));
}

export function generateMetadata(_request: unknown, params: { brand?: string; id?: string }) {
  const brand = getBrand(params.brand ?? "");
  const product = getProduct(params.id ?? "");
  if (!brand || !product || product.brand !== brand.slug) return null;
  return buildMetadata(productSeo(brand, product));
}

export default function ProductDetail() {
  const { brand: brandSlug, id } = useLocalSearchParams<{ brand: string; id: string }>();
  const brand = getBrand(brandSlug);
  const product = getProduct(id);

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>("description");
  const cart = useCart();
  const wishlist = useWishlist();
  const { showToast } = useToast();

  if (!brand || !product || product.brand !== brand.slug) {
    return (
      <Screen>
        <PageHead
          title="Produit introuvable"
          description="Ce produit n'existe pas ou n'est plus disponible."
          path="/404"
        />
        <Container className="py-24">
          <Text className="font-display text-[24px] text-ink">Produit introuvable</Text>
          <Link href="/" className="mt-4 font-sans text-[13px] text-stone underline">
            Retour à l'accueil
          </Link>
        </Container>
      </Screen>
    );
  }

  const related = productsForBrand(brand.slug)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);
  const otherBrandPicks = crossBrandRelated(product, 4);

  const galleryLabels = ["Face", "Détail", "Porté"];

  return (
    <Screen>
      <PageHead {...productSeo(brand, product)} />
      <JsonLd data={productSchema(brand, product)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: brand.shortName, path: `/brand/${brand.slug}` },
          { name: product.name, path: `/brand/${brand.slug}/product/${product.id}` },
        ])}
      />

      <Container className="pt-6 pb-2">
        <View className="flex-row items-center gap-2 flex-wrap">
          <Link href="/" className="font-sans text-[12px] text-stone">
            Accueil
          </Link>
          <Text className="font-sans text-[12px] text-stone">/</Text>
          <Link href={`/brand/${brand.slug}`} className="font-sans text-[12px] text-stone">
            {brand.shortName}
          </Link>
          <Text className="font-sans text-[12px] text-stone">/</Text>
          <Text className="font-sans text-[12px] text-ink">{product.name}</Text>
        </View>
      </Container>

      <Container className="pt-6 pb-16 md:pb-24">
        <View className="flex-col md:flex-row gap-10 md:gap-16">
          {/* Gallery */}
          <View className="w-full md:w-[52%] gap-3">
            <View className="aspect-[3/4] w-full bg-cream">
              <PlaceholderArt
                category={product.category}
                tone={product.tone}
                caption={galleryLabels[activeImage]}
                className="flex-1"
              />
            </View>
            <View className="flex-row gap-3">
              {galleryLabels.map((label, i) => (
                <Pressable
                  key={label}
                  onPress={() => setActiveImage(i)}
                  className={`flex-1 aspect-[3/4] bg-cream ${
                    activeImage === i ? "opacity-100" : "opacity-60"
                  }`}
                  accessibilityRole="button"
                  accessibilityLabel={`Voir la photo : ${label}`}
                >
                  <PlaceholderArt category={product.category} tone={product.tone} caption={label} className="flex-1" />
                </Pressable>
              ))}
            </View>
          </View>

          {/* Info */}
          <View className="flex-1 gap-6">
            <View className="flex-row items-start justify-between">
              <View className="flex-1">
                <Eyebrow style={{ color: brand.accent }}>{brand.shortName}</Eyebrow>
                <Heading
                  level={1}
                  className="font-display text-[28px] md:text-[32px] text-ink mt-2 leading-9"
                >
                  {product.name}
                </Heading>
                <View className="flex-row items-center gap-3 mt-3">
                  <Text
                    className={`font-sans-medium text-[18px] ${product.compareAtPrice ? "text-brick" : "text-ink"}`}
                    style={{ fontVariant: ["tabular-nums"] }}
                  >
                    {formatMAD(product.price)}
                  </Text>
                  {product.compareAtPrice && (
                    <>
                      <Text
                        className="font-sans text-[14px] text-stone line-through"
                        style={{ fontVariant: ["tabular-nums"] }}
                      >
                        {formatMAD(product.compareAtPrice)}
                      </Text>
                      <View className="bg-brick px-2 py-0.5">
                        <Text className="text-paper font-sans-medium text-[10px] uppercase tracking-wide">
                          Soldes
                        </Text>
                      </View>
                    </>
                  )}
                </View>
              </View>
              <Pressable
                onPress={() => {
                  const nowInWishlist = !wishlist.has(product.id);
                  wishlist.toggle(product.id);
                  showToast(
                    nowInWishlist
                      ? "Ajouté à votre liste d'envies"
                      : "Retiré de votre liste d'envies"
                  );
                }}
                accessibilityRole="button"
                accessibilityLabel={
                  wishlist.has(product.id)
                    ? "Retirer de la liste d'envies"
                    : "Ajouter à la liste d'envies"
                }
                accessibilityState={{ selected: wishlist.has(product.id) }}
                hitSlop={8}
                className={`w-11 h-11 rounded-full items-center justify-center border ${
                  wishlist.has(product.id) ? "bg-brick border-brick" : "border-line"
                }`}
              >
                <Ionicons
                  name={wishlist.has(product.id) ? "heart" : "heart-outline"}
                  size={20}
                  color={wishlist.has(product.id) ? "#F7F5F1" : "#14110F"}
                />
              </Pressable>
            </View>

            <Rule />

            {/* Colors */}
            <View className="gap-3">
              <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                Couleur — {product.colors[selectedColor].name}
              </Text>
              <View className="flex-row gap-3">
                {product.colors.map((color, i) => (
                  <Pressable
                    key={color.name}
                    onPress={() => setSelectedColor(i)}
                    accessibilityRole="button"
                    accessibilityLabel={`Couleur ${color.name}`}
                    accessibilityState={{ selected: selectedColor === i }}
                    className={`w-9 h-9 rounded-full items-center justify-center border ${
                      selectedColor === i ? "border-ink" : "border-transparent"
                    }`}
                  >
                    <View
                      style={{ backgroundColor: color.hex }}
                      className="w-7 h-7 rounded-full border border-line"
                    />
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Sizes */}
            <View className="gap-3">
              <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                Taille
              </Text>
              <View className="flex-row flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <Pressable
                    key={size}
                    onPress={() => setSelectedSize(size)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: selectedSize === size }}
                    className={`min-w-[46px] px-3 py-2.5 items-center border ${
                      selectedSize === size ? "bg-ink border-ink" : "border-line"
                    }`}
                  >
                    <Text
                      className={`font-sans text-[12px] ${
                        selectedSize === size ? "text-paper" : "text-ink"
                      }`}
                    >
                      {size}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Add to bag */}
            <Pressable
              onPress={() => {
                if (!selectedSize) return;
                cart.addItem(product.id, product.colors[selectedColor].name, selectedSize);
                setAdded(true);
              }}
              disabled={!selectedSize}
              accessibilityRole="button"
              className={`h-14 items-center justify-center ${
                !selectedSize ? "bg-stonelight" : added ? "bg-forest" : "bg-ink"
              }`}
            >
              <Text className="font-sans-medium text-[13px] uppercase tracking-wide text-paper">
                {!selectedSize ? "Choisir une taille" : added ? "Ajouté au panier" : "Ajouter au panier"}
              </Text>
            </Pressable>

            <StoreAvailability product={product} />

            {/* Accordion */}
            <View className="border-t border-line">
              <AccordionRow
                title="Description"
                open={openSection === "description"}
                onPress={() =>
                  setOpenSection(openSection === "description" ? null : "description")
                }
              >
                <Text className="font-sans text-[13px] leading-5 text-stone">
                  {product.description}
                </Text>
              </AccordionRow>
              <AccordionRow
                title="Composition & entretien"
                open={openSection === "details"}
                onPress={() => setOpenSection(openSection === "details" ? null : "details")}
              >
                <View className="gap-1.5">
                  {product.details.map((d) => (
                    <Text key={d} className="font-sans text-[13px] leading-5 text-stone">
                      · {d}
                    </Text>
                  ))}
                </View>
              </AccordionRow>
              <AccordionRow
                title="Livraison & retours"
                open={openSection === "delivery"}
                onPress={() => setOpenSection(openSection === "delivery" ? null : "delivery")}
              >
                <Text className="font-sans text-[13px] leading-5 text-stone">
                  Livraison estimée sous 2 à 4 jours ouvrés partout au Maroc. Retour possible
                  en boutique {brand.shortName} sous 30 jours avec ticket de caisse.
                </Text>
              </AccordionRow>
            </View>
          </View>
        </View>
      </Container>

      {related.length > 0 && (
        <Container className="pb-16">
          <Rule className="mb-14" />
          <Eyebrow>Même vestiaire</Eyebrow>
          <Heading level={2} className="font-display text-[26px] text-ink mt-2 mb-10">
            Plus de {brand.shortName}
          </Heading>
          <ProductGrid products={related} />
        </Container>
      )}

      {otherBrandPicks.length > 0 && (
        <Container className="pb-24">
          <Rule className="mb-14" />
          <Eyebrow>Autres marques Vogue Retail</Eyebrow>
          <Heading level={2} className="font-display text-[26px] text-ink mt-2 mb-10">
            Vous pourriez aussi aimer
          </Heading>
          <ProductGrid products={otherBrandPicks} />
        </Container>
      )}
    </Screen>
  );
}

function AccordionRow({
  title,
  open,
  onPress,
  children,
}: {
  title: string;
  open: boolean;
  onPress: () => void;
  children: React.ReactNode;
}) {
  return (
    <View className="border-b border-line">
      <Pressable
        onPress={onPress}
        className="flex-row items-center justify-between py-4"
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
      >
        <Text className="font-sans-medium text-[13px] text-ink">{title}</Text>
        <Feather name={open ? "minus" : "plus"} size={16} color="#14110F" />
      </Pressable>
      {open && <View className="pb-4">{children}</View>}
    </View>
  );
}
