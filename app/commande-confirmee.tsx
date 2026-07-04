import { useLocalSearchParams, Link } from "expo-router";
import { View, Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import { Container, Eyebrow, Heading, Rule, PrimaryButton, SecondaryButton } from "../components/ui";
import { useAccount } from "../context/AccountContext";
import { formatMAD } from "../lib/format";

export default function CommandeConfirmee() {
  const { order: orderId } = useLocalSearchParams<{ order?: string }>();
  const account = useAccount();
  const order = account.orders.find((o) => o.id === orderId);

  return (
    <Screen>
      <PageHead
        title="Commande confirmée"
        description="Votre commande Vogue Retail a bien été confirmée."
        path="/commande-confirmee"
        noindex
      />

      <Container className="pt-20 pb-24 items-center">
        <View className="w-16 h-16 rounded-full bg-forest/15 items-center justify-center mb-6">
          <Feather name="check" size={28} color="#3F5D45" />
        </View>
        <Eyebrow>Merci !</Eyebrow>
        <Heading
          level={1}
          className="font-display text-[32px] md:text-[44px] text-ink mt-3 text-center max-w-[560px]"
        >
          Votre commande est confirmée
        </Heading>
        {order && (
          <Text className="font-sans text-[14px] text-stone mt-4 text-center max-w-[480px]">
            Commande #{order.id.slice(-8)} — un e-mail de confirmation a été envoyé à{" "}
            {account.profile?.email}. Vous recevrez un message dès son expédition.
          </Text>
        )}

        {order && (
          <View className="w-full max-w-[440px] mt-10 border border-line p-6 gap-4">
            <View className="flex-row justify-between">
              <Text className="font-sans text-[13px] text-stone">Total</Text>
              <Text
                className="font-sans-medium text-[15px] text-ink"
                style={{ fontVariant: ["tabular-nums"] }}
              >
                {formatMAD(order.subtotal)}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="font-sans text-[13px] text-stone">Paiement</Text>
              <Text className="font-sans text-[13px] text-ink">
                {order.paymentMethod === "card" ? "Carte bancaire" : "Paiement à la livraison"}
              </Text>
            </View>
            <Rule />
            <View className="gap-1">
              <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                Livraison
              </Text>
              <Text className="font-sans text-[13px] text-stone">{order.address.fullName}</Text>
              <Text className="font-sans text-[13px] text-stone">
                {order.address.address}, {order.address.city}
              </Text>
            </View>
          </View>
        )}

        <View className="flex-row flex-wrap gap-4 mt-10 justify-center">
          <Link href={order ? `/compte/commandes/${order.id}` : "/compte/commandes"} asChild>
            <PrimaryButton label="Suivre ma commande" onPress={() => {}} className="px-8" />
          </Link>
          <Link href="/" asChild>
            <SecondaryButton label="Continuer mes achats" onPress={() => {}} className="px-8" />
          </Link>
        </View>
      </Container>
    </Screen>
  );
}
