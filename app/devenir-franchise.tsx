import { View, Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import { JsonLd } from "../components/JsonLd";
import { Container, Eyebrow, Heading, Rule } from "../components/ui";
import { buildMetadata } from "../lib/seo";
import { breadcrumbSchema } from "../lib/schema";

const TITLE = "Devenir franchisé";
const DESCRIPTION =
  "Rejoignez Vogue Retail Group et développez une franchise Women'secret, Cortefiel, Springfield ou Pedro del Hierro au Maroc.";

export function generateMetadata() {
  return buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/devenir-franchise" });
}

const STEPS = [
  {
    icon: "file-text" as const,
    title: "Candidature",
    body: "Envoyez-nous votre dossier de candidature avec vos motivations et votre projet d'implantation.",
  },
  {
    icon: "users" as const,
    title: "Échange",
    body: "Un membre de Vogue Retail Group vous contacte pour étudier ensemble le potentiel de votre projet.",
  },
  {
    icon: "map-pin" as const,
    title: "Implantation",
    body: "Nous vous accompagnons dans le choix de l'emplacement, l'aménagement et la formation de vos équipes.",
  },
];

export default function DevenirFranchise() {
  return (
    <Screen>
      <PageHead title={TITLE} description={DESCRIPTION} path="/devenir-franchise" />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Devenir franchisé", path: "/devenir-franchise" },
        ])}
      />

      <Container className="pt-14 pb-10">
        <Eyebrow>Rejoignez-nous</Eyebrow>
        <Heading level={1} className="font-display text-[36px] md:text-[44px] text-ink mt-3 max-w-[600px]">
          Comment devenir franchisé ?
        </Heading>
        <Text className="font-sans text-[14px] text-stone mt-3 max-w-[520px]">
          Vogue Retail Group développe au Maroc quatre maisons de mode internationales. Nous
          étudions chaque projet de franchise avec attention, ville par ville.
        </Text>
      </Container>

      <Rule />

      <Container className="py-14">
        <View className="flex-row flex-wrap gap-x-10 gap-y-10">
          {STEPS.map((step, i) => (
            <View key={step.title} className="flex-1 min-w-[220px] gap-2.5">
              <Text className="font-display text-[13px] text-stone">0{i + 1}</Text>
              <Feather name={step.icon} size={20} color="#14110F" />
              <Text className="font-sans-medium text-[14px] text-ink">{step.title}</Text>
              <Text className="font-sans text-[13px] text-stone leading-5">{step.body}</Text>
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
            <Feather name="mail" size={15} color="#14110F" />
            <Text className="font-sans text-[14px] text-ink">franchise@vogueretail.ma</Text>
          </View>
        </View>
      </Container>
    </Screen>
  );
}
