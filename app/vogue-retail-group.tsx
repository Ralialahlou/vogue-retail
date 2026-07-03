import { View, Text, Image } from "react-native";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import { JsonLd } from "../components/JsonLd";
import { Container, Eyebrow, Rule, Heading } from "../components/ui";
import { brands } from "../data/brands";
import { stores } from "../data/stores";
import { buildMetadata } from "../lib/seo";
import { breadcrumbSchema } from "../lib/schema";

const GROUP_TITLE = "Vogue Retail Group";
const GROUP_DESCRIPTION =
  "Vogue Retail Group distribue au Maroc quatre marques internationales de mode : Women's Secret, Cortefiel, Springfield et Pedro del Hierro.";

export function generateMetadata() {
  return buildMetadata({
    title: GROUP_TITLE,
    description: GROUP_DESCRIPTION,
    path: "/vogue-retail-group",
  });
}

const STATS = [
  { value: "4", label: "Maisons de mode internationales" },
  { value: `${stores.length}`, label: "Points de vente au Maroc" },
  { value: "6", label: "Villes couvertes" },
  { value: "1880", label: "Année de fondation de notre plus ancienne maison" },
];

export default function VogueRetailGroup() {
  return (
    <Screen>
      <PageHead title={GROUP_TITLE} description={GROUP_DESCRIPTION} path="/vogue-retail-group" />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Vogue Retail Group", path: "/vogue-retail-group" },
        ])}
      />

      <Container className="pt-16 md:pt-24 pb-16">
        <Eyebrow>Institutionnel</Eyebrow>
        <Heading
          level={1}
          className="font-display text-[36px] md:text-[52px] leading-[42px] md:leading-[56px] text-ink mt-4 max-w-[760px]"
        >
          Le savoir-faire retail au service de quatre maisons de mode.
        </Heading>
        <Text className="font-sans text-[15px] leading-6 text-stone mt-6 max-w-[560px]">
          Vogue Retail Group est le distributeur officiel au Maroc de Women'secret, Cortefiel,
          Springfield et Pedro del Hierro. Depuis Casablanca, le groupe pilote l'ouverture et
          l'animation des boutiques, l'approvisionnement des collections et l'expérience client
          de ces quatre marques internationales.
        </Text>
      </Container>

      <Rule />

      <Container className="py-16">
        <View className="flex-row flex-wrap gap-x-10 gap-y-10">
          {STATS.map((stat) => (
            <View key={stat.label} className="min-w-[140px]">
              <Text className="font-display text-[40px] text-ink">{stat.value}</Text>
              <Text className="font-sans text-[12px] text-stone mt-1 max-w-[180px]">
                {stat.label}
              </Text>
            </View>
          ))}
        </View>
      </Container>

      <Rule />

      <Container className="py-16 md:py-24">
        <Eyebrow>Notre portefeuille</Eyebrow>
        <Heading level={2} className="font-display text-[28px] md:text-[36px] text-ink mt-2 mb-12">
          Quatre maisons, quatre écritures
        </Heading>

        <View className="gap-14">
          {brands.map((brand, i) => (
            <View key={brand.slug} className="flex-col md:flex-row gap-6 md:gap-14">
              <View className="w-full md:w-[140px]">
                <Text className="font-display-italic text-[15px] text-stone">
                  {String(i + 1).padStart(2, "0")}
                </Text>
              </View>
              <View className="flex-1 gap-3">
                <Image
                  source={brand.logo}
                  resizeMode="contain"
                  style={{ width: 180, height: 32 }}
                  accessibilityLabel={brand.name}
                />
                <Text className="font-sans text-[14px] leading-6 text-stone max-w-[600px]">
                  {brand.heritage}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </Container>

      <Rule />

      <Container className="py-16 md:py-24">
        <View className="flex-col md:flex-row gap-10">
          <View className="flex-1 gap-4">
            <Eyebrow>Vision omnicanale</Eyebrow>
            <Heading level={2} className="font-display text-[26px] text-ink">
              Le digital au service du magasin
            </Heading>
            <Text className="font-sans text-[14px] leading-6 text-stone max-w-[480px]">
              Nous travaillons à renforcer la complémentarité entre nos boutiques et notre
              plateforme digitale : disponibilité des articles en temps réel, retrait et
              retour simplifiés, et un service client unifié entre nos canaux physiques et
              digitaux.
            </Text>
          </View>
          <View className="flex-1 gap-4">
            <Eyebrow>Exigence retail</Eyebrow>
            <Heading level={2} className="font-display text-[26px] text-ink">
              Une expertise de terrain
            </Heading>
            <Text className="font-sans text-[14px] leading-6 text-stone max-w-[480px]">
              Ouverture de points de vente, mise en ligne rapide des nouveaux arrivages,
              formation de nos équipes en magasin : notre exigence retail façonne
              l'expérience de nos clientes et clients à chaque étape.
            </Text>
          </View>
        </View>
      </Container>
    </Screen>
  );
}
