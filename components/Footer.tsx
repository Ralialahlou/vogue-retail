import { View, Text, Pressable, Linking } from "react-native";
import { Link } from "expo-router";
import { AntDesign, Feather } from "@expo/vector-icons";
import { Container, Eyebrow, Rule } from "./ui";
import { NewsletterForm } from "./NewsletterForm";
import { brands } from "../data/brands";
import { FREE_SHIPPING_THRESHOLD_MAD, CALL_CENTERS, DELIVERY_LEAD_TIME, BRAND_SOCIAL_LINKS } from "../data/serviceInfo";
import { formatMAD } from "../lib/format";

const HELP_LINKS = [
  { label: "Service client", href: "/service-client" as const },
  { label: "Livraison & retours", href: "/service-client" as const },
  { label: "Nos boutiques", href: "/boutiques" as const },
  { label: "Vogue Retail Group", href: "/vogue-retail-group" as const },
  { label: "Comment devenir franchisé ?", href: "/devenir-franchise" as const },
  { label: "Conditions générales", href: "/conditions-generales" as const },
  { label: "Mon compte", href: "/compte" as const },
];

const INFO_BAR = [
  {
    icon: "truck" as const,
    title: "Livraison gratuite",
    description: `Livraison gratuite dès ${formatMAD(FREE_SHIPPING_THRESHOLD_MAD)} d'achat`,
    color: "#3F5D45",
  },
  {
    icon: "message-circle" as const,
    title: "Discutez avec nous",
    description: "Nous offrons une assistance par chat 24h/24 sur nos plateformes de médias sociaux",
    color: "#48607E",
  },
  {
    icon: "package" as const,
    title: "Articles de livraison",
    description: DELIVERY_LEAD_TIME,
    color: "#9C7A3C",
  },
];

export function Footer() {
  return (
    <View className="border-t border-line bg-paper mt-20">
      {/* Info bar */}
      <View className="bg-cream border-b border-line">
        <Container className="py-12">
          <View className="flex-row flex-wrap gap-x-10 gap-y-8">
            {INFO_BAR.map((item) => (
              <View key={item.title} className="flex-1 min-w-[220px] gap-2.5">
                <View
                  className="w-11 h-11 rounded-full items-center justify-center"
                  style={{ backgroundColor: `${item.color}1F` }}
                >
                  <Feather name={item.icon} size={18} color={item.color} />
                </View>
                <Text className="font-sans-medium text-[13px] text-ink uppercase tracking-wide">
                  {item.title}
                </Text>
                <Text className="font-sans text-[12px] text-stone leading-5">
                  {item.description}
                </Text>
              </View>
            ))}

            <View className="flex-1 min-w-[220px] gap-2.5">
              <View
                className="w-11 h-11 rounded-full items-center justify-center"
                style={{ backgroundColor: "#8C4A3B1F" }}
              >
                <Feather name="phone" size={18} color="#8C4A3B" />
              </View>
              <Text className="font-sans-medium text-[13px] text-ink uppercase tracking-wide">
                Appelez-nous
              </Text>
              <View className="gap-1">
                {CALL_CENTERS.map((c) => (
                  <Text key={c.mall} className="font-sans text-[12px] text-stone leading-5">
                    {c.mall} : {c.phones.join(" / ")}
                  </Text>
                ))}
              </View>
            </View>
          </View>
        </Container>
      </View>

      {/* Newsletter */}
      <View className="bg-ink">
        <Container className="py-14">
          <View className="flex-col md:flex-row items-center md:items-end justify-between gap-6">
            <View className="items-center md:items-start gap-2">
              <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-paper/60">
                Newsletter
              </Text>
              <Text className="font-display text-[24px] md:text-[28px] text-paper text-center md:text-left">
                Restez informé(e) de nos nouveautés
              </Text>
            </View>
            <NewsletterForm variant="dark" className="w-full md:w-[420px]" />
          </View>
        </Container>
      </View>

      <Container className="py-14 gap-10">
        <View className="flex-col md:flex-row justify-between gap-10">
          <View className="max-w-[360px] gap-3">
            <Text className="font-display text-[20px] text-ink">Vogue Retail</Text>
            <Text className="font-sans text-[13px] leading-5 text-stone">
              Distributeur officiel au Maroc de Women'secret, Cortefiel, Springfield et Pedro
              del Hierro.
            </Text>
          </View>

          <View className="flex-row flex-wrap gap-10">
            <View className="gap-3">
              <Eyebrow>Nos marques</Eyebrow>
              {brands.map((b) => {
                const social = BRAND_SOCIAL_LINKS.find((s) => s.brand === b.shortName);
                return (
                  <View key={b.slug} className="flex-row items-center gap-2.5 py-0.5">
                    <Link href={`/brand/${b.slug}`} asChild>
                      <Pressable accessibilityRole="link" className="flex-row items-center gap-2">
                        <View
                          style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: b.accent }}
                        />
                        <Text className="font-sans text-[13px] text-ink">{b.shortName}</Text>
                      </Pressable>
                    </Link>
                    {social?.instagram && (
                      <Pressable
                        onPress={() => Linking.openURL(social.instagram!)}
                        accessibilityRole="link"
                        accessibilityLabel={`${b.shortName} sur Instagram`}
                        hitSlop={6}
                      >
                        <AntDesign name="instagram" size={13} color="#8A8378" />
                      </Pressable>
                    )}
                    {social?.facebook && (
                      <Pressable
                        onPress={() => Linking.openURL(social.facebook!)}
                        accessibilityRole="link"
                        accessibilityLabel={`${b.shortName} sur Facebook`}
                        hitSlop={6}
                      >
                        <AntDesign name="facebook" size={13} color="#8A8378" />
                      </Pressable>
                    )}
                  </View>
                );
              })}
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
