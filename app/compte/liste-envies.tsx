import { View, Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Screen } from "../../components/Screen";
import { PageHead } from "../../components/PageHead";
import { Container, Eyebrow, Heading } from "../../components/ui";
import { AccountShell } from "../../components/AccountShell";
import { ProductGrid } from "../../components/ProductGrid";
import { useWishlist } from "../../context/WishlistContext";
import { products } from "../../data/products";

export default function ListeEnvies() {
  const wishlist = useWishlist();
  const items = products.filter((p) => wishlist.productIds.includes(p.id));

  return (
    <Screen>
      <PageHead
        title="Ma liste d'envies"
        description="Retrouvez les produits enregistrés dans votre liste d'envies Vogue Retail."
        path="/compte/liste-envies"
        noindex
      />

      <Container className="pt-14 pb-24">
        <Eyebrow>Espace client</Eyebrow>
        <Heading level={1} className="font-display text-[32px] md:text-[40px] text-ink mt-3 mb-10">
          Mon compte
        </Heading>

        <AccountShell>
          <Heading level={2} className="font-display text-[24px] text-ink mb-8">
            Ma liste d'envies
          </Heading>

          {items.length > 0 ? (
            <ProductGrid products={items} />
          ) : (
            <View className="items-center py-16 gap-3">
              <Feather name="heart" size={26} color="#8A8378" />
              <Text className="font-sans text-[14px] text-stone text-center">
                Votre liste d'envies est vide pour le moment.
              </Text>
            </View>
          )}
        </AccountShell>
      </Container>
    </Screen>
  );
}
