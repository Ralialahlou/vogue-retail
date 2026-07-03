import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Screen } from "../../../components/Screen";
import { PageHead } from "../../../components/PageHead";
import { Container, Eyebrow, Heading } from "../../../components/ui";
import { AccountShell } from "../../../components/AccountShell";
import { useAccount } from "../../../context/AccountContext";
import { deriveOrderStatus, ORDER_STATUS_STEPS } from "../../../data/account-types";
import { formatMAD } from "../../../lib/format";

export default function Commandes() {
  const account = useAccount();

  return (
    <Screen>
      <PageHead
        title="Mes commandes"
        description="Suivez vos commandes Vogue Retail."
        path="/compte/commandes"
        noindex
      />

      <Container className="pt-14 pb-24">
        <Eyebrow>Espace client</Eyebrow>
        <Heading level={1} className="font-display text-[32px] md:text-[40px] text-ink mt-3 mb-10">
          Mon compte
        </Heading>

        <AccountShell>
        <View className="max-w-[640px]">
        <Heading level={2} className="font-display text-[24px] text-ink mb-8">
          Mes commandes
        </Heading>

        {account.orders.length === 0 ? (
          <View className="items-center py-16 gap-3">
            <Feather name="package" size={26} color="#8A8378" />
            <Text className="font-sans text-[14px] text-stone text-center">
              Vous n'avez pas encore passé de commande.
            </Text>
          </View>
        ) : (
          <View className="gap-4">
            {account.orders.map((order) => {
              const status = deriveOrderStatus(order);
              const statusLabel = ORDER_STATUS_STEPS.find((s) => s.key === status)?.label;
              const itemCount = order.items.reduce((sum, i) => sum + i.quantity, 0);
              return (
                <Link key={order.id} href={`/compte/commandes/${order.id}`} asChild>
                  <Pressable
                    accessibilityRole="link"
                    className="border border-line p-4 flex-row items-center justify-between"
                  >
                    <View className="gap-1">
                      <Text className="font-sans-medium text-[13px] text-ink">
                        Commande #{order.id.slice(-8)}
                      </Text>
                      <Text className="font-sans text-[12px] text-stone">
                        {new Date(order.createdAt).toLocaleDateString("fr-MA", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                        {" · "}
                        {itemCount} article{itemCount > 1 ? "s" : ""}
                      </Text>
                      <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-forest mt-1">
                        {statusLabel}
                      </Text>
                    </View>
                    <View className="items-end gap-2">
                      <Text
                        className="font-sans-medium text-[14px] text-ink"
                        style={{ fontVariant: ["tabular-nums"] }}
                      >
                        {formatMAD(order.subtotal)}
                      </Text>
                      <Feather name="chevron-right" size={16} color="#8A8378" />
                    </View>
                  </Pressable>
                </Link>
              );
            })}
          </View>
        )}
        </View>
        </AccountShell>
      </Container>
    </Screen>
  );
}
