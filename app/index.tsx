import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import { JsonLd } from "../components/JsonLd";
import { Container, Eyebrow, Rule, Heading } from "../components/ui";
import { BrandRail } from "../components/BrandRail";
import { BrandEditorial } from "../components/BrandEditorial";
import { CategoryEditorial } from "../components/CategoryEditorial";
import { EditorialLookbook } from "../components/EditorialLookbook";
import { NewsletterForm } from "../components/NewsletterForm";
import { HeroCarousel } from "../components/HeroCarousel";
import { CustomerServiceStrip } from "../components/CustomerServiceStrip";
import { ProductGrid } from "../components/ProductGrid";
import { newArrivals, bestsellers } from "../data/products";
import { buildMetadata } from "../lib/seo";
import { organizationSchema } from "../lib/schema";

const HOME_TITLE = "Women's Secret, Cortefiel, Springfield, Pedro del Hierro";
const HOME_DESCRIPTION =
  "Vogue Retail distribue au Maroc Women's Secret, Cortefiel, Springfield et Pedro del Hierro. Nouveautés et disponibilité en boutique en temps réel.";

export function generateMetadata() {
  return buildMetadata({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
  });
}

export default function Home() {
  const arrivals = newArrivals();
  const bestsellingProducts = bestsellers();

  return (
    <Screen>
      <PageHead title={HOME_TITLE} description={HOME_DESCRIPTION} path="/" />
      <JsonLd data={organizationSchema()} />

      <HeroCarousel />

      <Container className="pt-16 md:pt-24 pb-16 md:pb-24">
        <Eyebrow>Vogue Retail Group — Maroc</Eyebrow>
        <Heading
          level={1}
          className="font-display text-[40px] md:text-[64px] leading-[44px] md:leading-[68px] text-ink mt-4 max-w-[820px]"
        >
          Quatre maisons. Une même exigence.
        </Heading>
        <Text className="font-sans text-[15px] md:text-[17px] leading-6 text-stone mt-6 max-w-[520px]">
          Distributeur officiel de Women'secret, Cortefiel, Springfield et Pedro del Hierro,
          Vogue Retail réunit au Maroc quatre écritures de mode, d'une même exigence de
          qualité.
        </Text>
        <View className="flex-row items-center gap-2 mt-8">
          <Text className="font-sans-medium text-[13px] uppercase tracking-wide text-ink">
            Découvrir les collections
          </Text>
          <Feather name="arrow-down" size={14} color="#14110F" />
        </View>
      </Container>

      <EditorialLookbook />

      <Container className="pt-16 md:pt-24 pb-16 md:pb-24">
        <Eyebrow>Shop by category</Eyebrow>
        <Heading level={2} className="font-display text-[26px] md:text-[32px] text-ink mt-2 mb-8">
          Trouvez votre pièce
        </Heading>
        <CategoryEditorial />
      </Container>

      <BrandRail />

      <Container className="pt-16 md:pt-24 pb-8">
        <View className="flex-row items-end justify-between mb-10">
          <View>
            <Eyebrow>Nouveau shipment</Eyebrow>
            <Heading level={2} className="font-display text-[28px] md:text-[36px] text-ink mt-2">
              Dernières arrivées
            </Heading>
          </View>
          <Link href="/nouveautes" asChild>
            <Pressable className="flex-row items-center gap-2" accessibilityRole="link">
              <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                Voir tout
              </Text>
              <Feather name="arrow-right" size={13} color="#14110F" />
            </Pressable>
          </Link>
        </View>
        <ProductGrid products={arrivals} />
      </Container>

      <Container className="pt-8 pb-8">
        <View className="flex-row items-end justify-between mb-10">
          <View>
            <Eyebrow>Les plus demandées</Eyebrow>
            <Heading level={2} className="font-display text-[28px] md:text-[36px] text-ink mt-2">
              Meilleures ventes
            </Heading>
          </View>
          <Link href="/meilleures-ventes" asChild>
            <Pressable className="flex-row items-center gap-2" accessibilityRole="link">
              <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                Voir tout
              </Text>
              <Feather name="arrow-right" size={13} color="#14110F" />
            </Pressable>
          </Link>
        </View>
        <ProductGrid products={bestsellingProducts} />
      </Container>

      <Container className="pt-16 md:pt-24 pb-20 md:pb-24">
        <Eyebrow>Nos maisons</Eyebrow>
        <Heading level={2} className="font-display text-[26px] md:text-[32px] text-ink mt-2 mb-12">
          Quatre écritures de mode
        </Heading>
        <BrandEditorial />
      </Container>

      <View className="bg-cream border-y border-line">
        <Container className="py-16 items-center">
          <Eyebrow>Newsletter</Eyebrow>
          <Heading level={2} className="font-display text-[26px] md:text-[32px] text-ink mt-2 mb-3 text-center">
            Restez informé(e) de nos nouveautés
          </Heading>
          <Text className="font-sans text-[14px] text-stone text-center max-w-[440px] mb-7">
            Nouveautés, ventes privées et offres exclusives des quatre maisons Vogue Retail,
            directement dans votre boîte mail.
          </Text>
          <NewsletterForm className="w-full max-w-[440px]" />
        </Container>
      </View>

      <View className="mt-16">
        <CustomerServiceStrip />
      </View>

      <Container className="pb-20 pt-16">
        <Rule className="mb-16" />
        <View className="flex-col md:flex-row gap-10">
          <View className="flex-1 gap-4">
            <Eyebrow style={{ color: "#9C7A3C" }}>Le groupe</Eyebrow>
            <Heading level={2} className="font-display text-[26px] text-ink">
              Vogue Retail Group
            </Heading>
            <Text className="font-sans text-[14px] leading-6 text-stone max-w-[440px]">
              Depuis Casablanca, Vogue Retail Group porte au Maroc quatre marques
              internationales, avec un même savoir-faire retail et une même ambition
              d'excellence.
            </Text>
            <Link href="/vogue-retail-group" asChild>
              <Pressable className="flex-row items-center gap-2 mt-1" accessibilityRole="link">
                <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                  Découvrir le groupe
                </Text>
                <Feather name="arrow-right" size={13} color="#14110F" />
              </Pressable>
            </Link>
          </View>

          <View className="flex-1 gap-4">
            <Eyebrow style={{ color: "#3F5D45" }}>Omnicanal</Eyebrow>
            <Heading level={2} className="font-display text-[26px] text-ink">
              Disponible près de chez vous
            </Heading>
            <Text className="font-sans text-[14px] leading-6 text-stone max-w-[440px]">
              Chaque fiche produit indique sa disponibilité boutique par boutique, à
              Casablanca comme dans nos points de vente à Rabat, Marrakech, Tanger, Fès et
              Agadir.
            </Text>
            <Link href="/boutiques" asChild>
              <Pressable className="flex-row items-center gap-2 mt-1" accessibilityRole="link">
                <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                  Voir nos boutiques
                </Text>
                <Feather name="arrow-right" size={13} color="#14110F" />
              </Pressable>
            </Link>
          </View>
        </View>
      </Container>
    </Screen>
  );
}
