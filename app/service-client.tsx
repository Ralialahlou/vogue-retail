import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import { JsonLd } from "../components/JsonLd";
import { Container, Eyebrow, Heading, Rule } from "../components/ui";
import { buildMetadata } from "../lib/seo";
import { breadcrumbSchema } from "../lib/schema";

const TITLE = "Service client";
const DESCRIPTION =
  "Livraison, retours, paiement et contact — toutes les réponses à vos questions sur Vogue Retail.";

export function generateMetadata() {
  return buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/service-client" });
}

const TOPICS = [
  {
    icon: "truck" as const,
    title: "Livraison",
    body: "Livraison partout au Maroc sous 2 à 4 jours ouvrés. Le suivi de commande est disponible dans votre espace client dès l'expédition.",
  },
  {
    icon: "refresh-cw" as const,
    title: "Retours & échanges",
    body: "Vous disposez de 30 jours après réception pour retourner un article, en boutique ou par courrier, à condition qu'il soit non porté et dans son état d'origine.",
  },
  {
    icon: "credit-card" as const,
    title: "Paiement",
    body: "Réglez par carte bancaire au moment de la commande, ou choisissez le paiement à la livraison pour régler en espèces à réception.",
  },
  {
    icon: "gift" as const,
    title: "Emballage cadeau",
    body: "Ajoutez un emballage cadeau et un message personnalisé à votre commande directement depuis votre panier.",
  },
];

const FAQ = [
  {
    q: "Comment suivre ma commande ?",
    a: "Rendez-vous dans votre espace client, rubrique « Mes commandes », pour suivre chaque étape de la préparation à la livraison.",
  },
  {
    q: "Puis-je vérifier la disponibilité d'un article en boutique ?",
    a: "Oui, chaque fiche produit indique sa disponibilité boutique par boutique, mise à jour quotidiennement.",
  },
  {
    q: "Comment demander un retour ?",
    a: "Depuis le détail de votre commande, sélectionnez l'article concerné et choisissez « Retourner cet article » en précisant le motif.",
  },
  {
    q: "Les prix incluent-ils la TVA ?",
    a: "Oui, tous les prix affichés sont en dirhams marocains (MAD) et toutes taxes comprises.",
  },
];

export default function ServiceClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <Screen>
      <PageHead title={TITLE} description={DESCRIPTION} path="/service-client" />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Service client", path: "/service-client" },
        ])}
      />

      <Container className="pt-14 pb-10">
        <Eyebrow>Nous sommes là pour vous</Eyebrow>
        <Heading level={1} className="font-display text-[36px] md:text-[44px] text-ink mt-3 max-w-[600px]">
          Service client
        </Heading>
        <Text className="font-sans text-[14px] text-stone mt-3 max-w-[520px]">
          Livraison, retours, paiement : voici l'essentiel pour magasiner sereinement sur
          Vogue Retail.
        </Text>
      </Container>

      <Rule />

      <Container className="py-14">
        <View className="flex-row flex-wrap gap-x-10 gap-y-10">
          {TOPICS.map((topic) => (
            <View key={topic.title} className="flex-1 min-w-[240px] gap-2.5">
              <Feather name={topic.icon} size={20} color="#14110F" />
              <Text className="font-sans-medium text-[14px] text-ink">{topic.title}</Text>
              <Text className="font-sans text-[13px] text-stone leading-5">{topic.body}</Text>
            </View>
          ))}
        </View>
      </Container>

      <Rule />

      <Container className="py-14 max-w-[720px]">
        <Heading level={2} className="font-display text-[26px] text-ink mb-8">
          Questions fréquentes
        </Heading>
        <View className="border-t border-line">
          {FAQ.map((item, i) => (
            <View key={item.q} className="border-b border-line">
              <Pressable
                onPress={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex-row items-center justify-between py-4"
                accessibilityRole="button"
                accessibilityState={{ expanded: openFaq === i }}
              >
                <Text className="font-sans-medium text-[14px] text-ink flex-1 pr-4">
                  {item.q}
                </Text>
                <Feather name={openFaq === i ? "minus" : "plus"} size={16} color="#14110F" />
              </Pressable>
              {openFaq === i && (
                <Text className="font-sans text-[13px] text-stone leading-5 pb-4">{item.a}</Text>
              )}
            </View>
          ))}
        </View>
      </Container>

      <Rule />

      <Container className="py-14">
        <Heading level={2} className="font-display text-[26px] text-ink mb-6">
          Nous contacter
        </Heading>
        <View className="gap-2">
          <View className="flex-row items-center gap-2.5">
            <Feather name="phone" size={15} color="#14110F" />
            <Text className="font-sans text-[14px] text-ink">05 22 00 00 00</Text>
          </View>
          <View className="flex-row items-center gap-2.5">
            <Feather name="mail" size={15} color="#14110F" />
            <Text className="font-sans text-[14px] text-ink">contact@vogueretail.ma</Text>
          </View>
          <View className="flex-row items-center gap-2.5">
            <Feather name="clock" size={15} color="#14110F" />
            <Text className="font-sans text-[14px] text-ink">
              Du lundi au samedi, 9h00 – 19h00
            </Text>
          </View>
        </View>
      </Container>
    </Screen>
  );
}
