import { View, Text } from "react-native";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import { JsonLd } from "../components/JsonLd";
import { Container, Eyebrow, Heading, Rule } from "../components/ui";
import { buildMetadata } from "../lib/seo";
import { breadcrumbSchema } from "../lib/schema";

const TITLE = "Conditions générales de vente";
const DESCRIPTION =
  "Conditions générales de vente de Vogue Retail : commande, livraison, paiement, rétractation et garanties.";

export function generateMetadata() {
  return buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/conditions-generales" });
}

const SECTIONS = [
  {
    title: "1. Champ d'application",
    body: "Les présentes conditions générales de vente s'appliquent à toute commande passée sur le site Vogue Retail, distributeur officiel au Maroc de Women'secret, Cortefiel, Springfield et Pedro del Hierro.",
  },
  {
    title: "2. Commande et paiement",
    body: "Les commandes peuvent être réglées par carte bancaire au moment de l'achat ou en espèces à la livraison. Les prix affichés sont en dirhams marocains (MAD), toutes taxes comprises.",
  },
  {
    title: "3. Livraison",
    body: "Les commandes sont livrées partout au Maroc, généralement sous 5 jours ouvrables maximum à compter de la date de la commande. La livraison est offerte dès 1000 DHS d'achat.",
  },
  {
    title: "4. Droit de rétractation et retours",
    body: "Vous disposez de 30 jours après réception pour retourner un article non porté et dans son état d'origine, en boutique ou par courrier.",
  },
  {
    title: "5. Garanties",
    body: "Les articles vendus bénéficient des garanties légales de conformité applicables au Maroc.",
  },
];

export default function ConditionsGenerales() {
  return (
    <Screen>
      <PageHead title={TITLE} description={DESCRIPTION} path="/conditions-generales" />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Conditions générales", path: "/conditions-generales" },
        ])}
      />

      <Container className="pt-14 pb-10">
        <Eyebrow>Informations légales</Eyebrow>
        <Heading level={1} className="font-display text-[32px] md:text-[40px] text-ink mt-3">
          Conditions générales de vente
        </Heading>
      </Container>

      <Rule />

      <Container className="py-14 max-w-[720px] gap-10">
        {SECTIONS.map((section) => (
          <View key={section.title} className="gap-2.5">
            <Text className="font-sans-medium text-[14px] text-ink">{section.title}</Text>
            <Text className="font-sans text-[13px] leading-6 text-stone">{section.body}</Text>
          </View>
        ))}
      </Container>
    </Screen>
  );
}
