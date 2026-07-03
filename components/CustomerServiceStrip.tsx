import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Container } from "./ui";

const SERVICES: {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  description: string;
  color: string;
}[] = [
  {
    icon: "truck",
    title: "Livraison rapide",
    description: "Partout au Maroc sous 2 à 4 jours ouvrés.",
    color: "#3F5D45",
  },
  {
    icon: "refresh-cw",
    title: "Retours faciles",
    description: "30 jours pour changer d'avis, en boutique ou par courrier.",
    color: "#8C4A3B",
  },
  {
    icon: "credit-card",
    title: "Paiement flexible",
    description: "Carte bancaire ou paiement à la livraison.",
    color: "#9C7A3C",
  },
  {
    icon: "message-circle",
    title: "Service client",
    description: "Une question ? Notre équipe vous répond du lundi au samedi.",
    color: "#48607E",
  },
];

export function CustomerServiceStrip() {
  return (
    <View className="border-y border-line bg-cream">
      <Container className="py-14">
        <View className="flex-row flex-wrap gap-x-10 gap-y-8">
          {SERVICES.map((service) => (
            <View key={service.title} className="flex-1 min-w-[220px] gap-3">
              <View
                className="w-11 h-11 rounded-full items-center justify-center"
                style={{ backgroundColor: `${service.color}1F` }}
              >
                <Feather name={service.icon} size={18} color={service.color} />
              </View>
              <Text className="font-sans-medium text-[14px] text-ink">{service.title}</Text>
              <Text className="font-sans text-[13px] text-stone leading-5">
                {service.description}
              </Text>
            </View>
          ))}
        </View>
        <Link href="/service-client" asChild>
          <Pressable className="flex-row items-center gap-2 mt-10" accessibilityRole="link">
            <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
              Toutes nos réponses
            </Text>
            <Feather name="arrow-right" size={13} color="#14110F" />
          </Pressable>
        </Link>
      </Container>
    </View>
  );
}
