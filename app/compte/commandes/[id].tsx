import { useState } from "react";
import { View, Text, Pressable, TextInput } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";
import { Feather, Ionicons } from "@expo/vector-icons";
import { Screen } from "../../../components/Screen";
import { PageHead } from "../../../components/PageHead";
import { Container, Eyebrow, Heading, Rule, PrimaryButton } from "../../../components/ui";
import { AccountShell } from "../../../components/AccountShell";
import { PlaceholderArt } from "../../../components/PlaceholderArt";
import { useAccount } from "../../../context/AccountContext";
import { useToast } from "../../../context/ToastContext";
import { getProduct } from "../../../data/products";
import { getBrand } from "../../../data/brands";
import { formatMAD } from "../../../lib/format";
import { deriveOrderStatus, ORDER_STATUS_STEPS, RETURN_REASONS } from "../../../data/account-types";

export default function CommandeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const account = useAccount();
  const order = account.orders.find((o) => o.id === id);

  if (!order) {
    return (
      <Screen>
        <PageHead
          title="Commande introuvable"
          description="Cette commande n'existe pas ou n'est plus disponible."
          path="/compte/commandes"
          noindex
        />
        <Container className="py-24">
          <Text className="font-sans text-[14px] text-stone">Commande introuvable.</Text>
          <Link href="/compte/commandes" className="mt-4 font-sans text-[13px] text-ink underline">
            Retour aux commandes
          </Link>
        </Container>
      </Screen>
    );
  }

  const status = deriveOrderStatus(order);
  const currentStepIndex = ORDER_STATUS_STEPS.findIndex((s) => s.key === status);

  return (
    <Screen>
      <PageHead
        title={`Commande #${order.id.slice(-8)}`}
        description="Détail de votre commande Vogue Retail."
        path={`/compte/commandes/${order.id}`}
        noindex
      />

      <Container className="pt-14 pb-24">
        <Eyebrow>Espace client</Eyebrow>
        <Heading level={1} className="font-display text-[32px] md:text-[40px] text-ink mt-3 mb-10">
          Mon compte
        </Heading>

        <AccountShell>
        <View className="max-w-[680px]">
        <Link href="/compte/commandes" className="flex-row items-center gap-2 mb-6">
          <Feather name="arrow-left" size={14} color="#14110F" />
          <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
            Mes commandes
          </Text>
        </Link>

        <Eyebrow>Commande #{order.id.slice(-8)}</Eyebrow>
        <Heading level={2} className="font-display text-[28px] text-ink mt-3 mb-2">
          {new Date(order.createdAt).toLocaleDateString("fr-MA", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </Heading>

        {/* Status tracker */}
        <View className="flex-row items-center mt-8 mb-10">
          {ORDER_STATUS_STEPS.map((step, i) => (
            <View key={step.key} className="flex-1 items-center">
              <View className="flex-row items-center w-full">
                <View
                  className={`flex-1 h-px ${i === 0 ? "opacity-0" : i <= currentStepIndex ? "bg-ink" : "bg-line"}`}
                />
                <View
                  className={`w-3 h-3 rounded-full ${i <= currentStepIndex ? "bg-ink" : "bg-line"}`}
                />
                <View
                  className={`flex-1 h-px ${i === ORDER_STATUS_STEPS.length - 1 ? "opacity-0" : i < currentStepIndex ? "bg-ink" : "bg-line"}`}
                />
              </View>
              <Text
                className={`font-sans-medium text-[11px] uppercase tracking-wide mt-2 text-center ${
                  i <= currentStepIndex ? "text-ink" : "text-stone"
                }`}
              >
                {step.label}
              </Text>
            </View>
          ))}
        </View>

        <Rule />

        <View className="py-8 gap-6">
          {order.items.map((item) => (
            <OrderItemRow key={`${item.productId}-${item.color}-${item.size}`} order={order} item={item} />
          ))}
        </View>

        <Rule />

        <View className="pt-6 gap-4">
          <View className="flex-row justify-between">
            <Text className="font-sans-medium text-[13px] text-ink">Sous-total</Text>
            <Text className="font-sans-medium text-[14px] text-ink" style={{ fontVariant: ["tabular-nums"] }}>
              {formatMAD(order.subtotal)}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="font-sans text-[13px] text-stone">Paiement</Text>
            <Text className="font-sans text-[13px] text-ink">
              {order.paymentMethod === "card" ? "Carte bancaire" : "Paiement à la livraison"}
            </Text>
          </View>
          {order.giftWrap && (
            <View className="flex-row justify-between">
              <Text className="font-sans text-[13px] text-stone">Emballage cadeau</Text>
              <Text className="font-sans text-[13px] text-ink">Oui</Text>
            </View>
          )}
        </View>

        <Rule className="my-6" />

        <View className="gap-2">
          <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
            Adresse de livraison
          </Text>
          <Text className="font-sans text-[13px] text-stone">{order.address.fullName}</Text>
          <Text className="font-sans text-[13px] text-stone">{order.address.address}</Text>
          <Text className="font-sans text-[13px] text-stone">{order.address.city}</Text>
          <Text className="font-sans text-[13px] text-stone">{order.address.phone}</Text>
        </View>
        </View>
        </AccountShell>
      </Container>
    </Screen>
  );
}

function OrderItemRow({
  order,
  item,
}: {
  order: ReturnType<typeof useAccount>["orders"][number];
  item: (typeof order.items)[number];
}) {
  const account = useAccount();
  const { showToast } = useToast();
  const product = getProduct(item.productId);
  const brand = product ? getBrand(product.brand) : undefined;
  const [panel, setPanel] = useState<"review" | "return" | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reason, setReason] = useState(RETURN_REASONS[0]);

  if (!product) return null;

  const review = order.reviews[item.productId];
  const returnRequest = order.returns[item.productId];

  return (
    <View className="gap-3">
      <View className="flex-row gap-3">
        <View style={{ width: 72, height: 96 }} className="bg-cream">
          <PlaceholderArt category={product.category} tone={product.tone} className="flex-1" />
        </View>
        <View className="flex-1 gap-1">
          <Text className="font-sans text-[10px] uppercase tracking-wide text-stone">
            {brand?.shortName}
          </Text>
          <Text className="font-sans-medium text-[13px] text-ink">{product.name}</Text>
          <Text className="font-sans text-[12px] text-stone">
            {item.color} · {item.size} · Qté {item.quantity}
          </Text>
          <Text className="font-sans-medium text-[13px] text-ink mt-1" style={{ fontVariant: ["tabular-nums"] }}>
            {formatMAD(item.price * item.quantity)}
          </Text>

          <View className="flex-row gap-4 mt-2">
            {!review && (
              <Pressable onPress={() => setPanel(panel === "review" ? null : "review")}>
                <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-ink underline">
                  Laisser un avis
                </Text>
              </Pressable>
            )}
            {!returnRequest && (
              <Pressable onPress={() => setPanel(panel === "return" ? null : "return")}>
                <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-brick underline">
                  Retourner cet article
                </Text>
              </Pressable>
            )}
          </View>
        </View>
      </View>

      {review && (
        <View className="bg-cream px-3 py-2.5 gap-1">
          <View className="flex-row gap-0.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <Ionicons
                key={n}
                name={n <= review.rating ? "star" : "star-outline"}
                size={12}
                color={n <= review.rating ? "#9C7A3C" : "#DEDACE"}
              />
            ))}
          </View>
          <Text className="font-sans text-[12px] text-ink">{review.comment}</Text>
        </View>
      )}

      {returnRequest && (
        <View className="bg-cream px-3 py-2.5 gap-1">
          <Text className="font-sans-medium text-[12px] text-ink">
            Retour demandé — {returnRequest.reason}
          </Text>
          {returnRequest.comment ? (
            <Text className="font-sans text-[12px] text-stone">{returnRequest.comment}</Text>
          ) : null}
        </View>
      )}

      {panel === "review" && (
        <View className="border border-line p-4 gap-3">
          <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
            Votre note
          </Text>
          <View className="flex-row gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <Pressable key={n} onPress={() => setRating(n)} hitSlop={4}>
                <Ionicons
                  name={n <= rating ? "star" : "star-outline"}
                  size={20}
                  color={n <= rating ? "#9C7A3C" : "#DEDACE"}
                />
              </Pressable>
            ))}
          </View>
          <TextInput
            value={comment}
            onChangeText={setComment}
            placeholder="Votre commentaire"
            placeholderTextColor="#8A8378"
            multiline
            numberOfLines={3}
            className="border border-line px-3 py-2 font-sans text-[13px] text-ink"
            style={{ minHeight: 70, textAlignVertical: "top" }}
          />
          <PrimaryButton
            label="Envoyer mon avis"
            onPress={() => {
              account.addReview(order.id, item.productId, { rating, comment });
              setPanel(null);
              setComment("");
              showToast("Merci pour votre avis !");
            }}
          />
        </View>
      )}

      {panel === "return" && (
        <View className="border border-line p-4 gap-3">
          <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
            Motif du retour
          </Text>
          <View className="gap-2">
            {RETURN_REASONS.map((r) => (
              <Pressable
                key={r}
                onPress={() => setReason(r)}
                className="flex-row items-center gap-2.5"
                accessibilityRole="radio"
                accessibilityState={{ checked: reason === r }}
              >
                <View
                  className={`w-4 h-4 rounded-full border items-center justify-center ${
                    reason === r ? "border-ink" : "border-line"
                  }`}
                >
                  {reason === r && <View className="w-2 h-2 rounded-full bg-ink" />}
                </View>
                <Text className="font-sans text-[13px] text-ink">{r}</Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            value={comment}
            onChangeText={setComment}
            placeholder="Précisions (optionnel)"
            placeholderTextColor="#8A8378"
            multiline
            numberOfLines={2}
            className="border border-line px-3 py-2 font-sans text-[13px] text-ink"
            style={{ minHeight: 60, textAlignVertical: "top" }}
          />
          <PrimaryButton
            label="Demander le retour"
            onPress={() => {
              account.requestReturn(order.id, item.productId, { reason, comment });
              setPanel(null);
              setComment("");
              showToast("Votre demande de retour a été envoyée");
            }}
          />
        </View>
      )}
    </View>
  );
}
