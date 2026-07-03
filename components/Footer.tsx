import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { AntDesign, Feather } from "@expo/vector-icons";
import { Container, Eyebrow, Rule } from "./ui";
import { brands } from "../data/brands";

const HELP_LINKS = [
  { label: "Service client", href: "/service-client" as const },
  { label: "Livraison & retours", href: "/service-client" as const },
  { label: "Nos boutiques", href: "/boutiques" as const },
  { label: "Vogue Retail Group", href: "/vogue-retail-group" as const },
  { label: "Mon compte", href: "/compte" as const },
];

const SOCIAL_LINKS: { icon: keyof typeof AntDesign.glyphMap; label: string }[] = [
  { icon: "instagram", label: "Instagram" },
  { icon: "facebook", label: "Facebook" },
  { icon: "youtube", label: "YouTube" },
];

const TRUST_BADGES: { icon: keyof typeof Feather.glyphMap; label: string }[] = [
  { icon: "shield", label: "Paiement sécurisé" },
  { icon: "truck", label: "Livraison partout au Maroc" },
  { icon: "refresh-cw", label: "Retours sous 30 jours" },
];

export function Footer() {
  return (
    <View className="border-t border-line bg-paper mt-20">
      <Container className="py-14 gap-10">
        <View className="flex-col md:flex-row justify-between gap-10">
          <View className="max-w-[360px] gap-5">
            <View className="gap-3">
              <Text className="font-display text-[20px] text-ink">Vogue Retail</Text>
              <Text className="font-sans text-[13px] leading-5 text-stone">
                Distributeur officiel au Maroc de Women'secret, Cortefiel, Springfield et Pedro
                del Hierro.
              </Text>
            </View>
            <View className="flex-row items-center gap-4">
              {SOCIAL_LINKS.map((s) => (
                <View
                  key={s.label}
                  accessibilityRole="link"
                  accessibilityLabel={s.label}
                  className="w-9 h-9 rounded-full border border-line items-center justify-center"
                >
                  <AntDesign name={s.icon} size={15} color="#14110F" />
                </View>
              ))}
            </View>
            <View className="gap-2.5 pt-1">
              {TRUST_BADGES.map((t) => (
                <View key={t.label} className="flex-row items-center gap-2.5">
                  <Feather name={t.icon} size={14} color="#8A8378" />
                  <Text className="font-sans text-[12px] text-stone">{t.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className="flex-row flex-wrap gap-10">
            <View className="gap-3">
              <Eyebrow>Nos marques</Eyebrow>
              {brands.map((b) => (
                <Link key={b.slug} href={`/brand/${b.slug}`} asChild>
                  <Pressable accessibilityRole="link" className="flex-row items-center gap-2 py-0.5">
                    <View
                      style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: b.accent }}
                    />
                    <Text className="font-sans text-[13px] text-ink">{b.shortName}</Text>
                  </Pressable>
                </Link>
              ))}
            </View>

            <View className="gap-3">
              <Eyebrow>Informations</Eyebrow>
              {HELP_LINKS.map((l) => (
                <Link key={l.label} href={l.href} asChild>
                  <Pressable accessibilityRole="link">
                    <Text className="font-sans text-[13px] text-ink py-0.5">{l.label}</Text>
                  </Pressable>
                </Link>
              ))}
            </View>
          </View>
        </View>

        <Rule />

        <View className="flex-col md:flex-row justify-between gap-2">
          <Text className="font-sans text-[11px] text-stone">
            © {new Date().getFullYear()} Vogue Retail Group — Maroc
          </Text>
          <Text className="font-sans text-[11px] text-stone">
            Prix affichés en dirhams marocains (MAD), TTC
          </Text>
        </View>
      </Container>
    </View>
  );
}
