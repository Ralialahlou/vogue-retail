import { View, Pressable, Image, Text, ScrollView } from "react-native";
import { Link, usePathname } from "expo-router";
import { Container } from "./ui";
import { brands } from "../data/brands";

export function BrandBar() {
  const pathname = usePathname();

  return (
    <View className="border-b border-line bg-cream">
      <Container className="py-3" style={{ position: "relative" }}>
        {/* Absolutely positioned so the logo row can center against the full
            bar width, unaffected by the group link's width on the right. */}
        <View
          className="hidden md:flex"
          style={{ position: "absolute", right: 0, top: 0, bottom: 0, justifyContent: "center" }}
        >
          <Link href="/vogue-retail-group" asChild>
            <Pressable accessibilityRole="link">
              <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-stone">
                Vogue Retail Group
              </Text>
            </Pressable>
          </Link>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
            flexGrow: 1,
          }}
        >
          {brands.map((brand) => {
            const active = pathname === `/brand/${brand.slug}`;
            return (
              <Link key={brand.slug} href={`/brand/${brand.slug}`} asChild>
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel={`Voir ${brand.name}`}
                  className={active ? "opacity-100" : "opacity-70"}
                  style={{ paddingVertical: 4 }}
                >
                  <Image
                    source={brand.logo}
                    resizeMode="contain"
                    style={{ width: 110, height: 22 }}
                    accessibilityLabel={brand.name}
                  />
                </Pressable>
              </Link>
            );
          })}
        </ScrollView>
      </Container>
    </View>
  );
}
