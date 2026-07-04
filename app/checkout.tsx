import { useState } from "react";
import { View, Text, Pressable, TextInput } from "react-native";
import { Link, router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import {
  Container,
  Eyebrow,
  Heading,
  Rule,
  FormField,
  PrimaryButton,
} from "../components/ui";
import { PlaceholderArt } from "../components/PlaceholderArt";
import { useCart } from "../context/CartContext";
import { useAccount } from "../context/AccountContext";
import { getProduct } from "../data/products";
import { getBrand } from "../data/brands";
import { formatMAD } from "../lib/format";
import { PaymentMethod } from "../data/account-types";

export default function Checkout() {
  const cart = useCart();
  const account = useAccount();

  if (cart.lines.length === 0) {
    return (
      <Screen>
        <PageHead
          title="Panier"
          description="Votre panier Vogue Retail."
          path="/checkout"
          noindex
        />
        <Container className="py-24 items-center gap-4">
          <Feather name="shopping-bag" size={26} color="#8A8378" />
          <Text className="font-sans text-[14px] text-stone">Votre panier est vide.</Text>
          <Link href="/" className="font-sans-medium text-[12px] uppercase tracking-wide text-ink underline">
            Continuer mes achats
          </Link>
        </Container>
      </Screen>
    );
  }

  if (!account.isLoggedIn) {
    return (
      <Screen>
        <PageHead
          title="Finaliser ma commande"
          description="Créez un compte pour finaliser votre commande Vogue Retail."
          path="/checkout"
          noindex
        />
        <Container className="py-24 items-center gap-4 max-w-[420px]">
          <Feather name="user" size={26} color="#8A8378" />
          <Text className="font-sans text-[14px] text-stone text-center">
            Créez un compte ou connectez-vous pour finaliser votre commande. Votre panier est
            conservé.
          </Text>
          <Link href="/compte" asChild>
            <Pressable className="h-12 px-6 bg-ink items-center justify-center" accessibilityRole="link">
              <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-paper">
                Créer mon compte
              </Text>
            </Pressable>
          </Link>
        </Container>
      </Screen>
    );
  }

  return <CheckoutFlow />;
}

function CheckoutFlow() {
  const cart = useCart();
  const account = useAccount();

  const defaultAddress = account.addresses.find((a) => a.isDefault) ?? account.addresses[0];
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    defaultAddress?.id ?? null
  );
  const [addingAddress, setAddingAddress] = useState(account.addresses.length === 0);
  const [newAddress, setNewAddress] = useState({
    label: "",
    fullName: account.profile?.fullName ?? "",
    phone: account.profile?.phone ?? "",
    address: "",
    city: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "" });
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedAddress = account.addresses.find((a) => a.id === selectedAddressId);

  const placeOrder = () => {
    setError(null);
    let address = selectedAddress;

    if (addingAddress || !address) {
      if (!newAddress.fullName.trim() || !newAddress.address.trim() || !newAddress.city.trim()) {
        setError("Merci de compléter votre adresse de livraison.");
        return;
      }
      address = account.addAddress({
        label: newAddress.label || "Adresse",
        fullName: newAddress.fullName,
        phone: newAddress.phone,
        address: newAddress.address,
        city: newAddress.city,
      });
    }

    if (paymentMethod === "card") {
      if (!card.number.trim() || !card.expiry.trim() || !card.cvc.trim()) {
        setError("Merci de compléter les informations de votre carte.");
        return;
      }
    }

    setPlacing(true);
    const items = cart.lines
      .map((line) => {
        const product = getProduct(line.productId);
        if (!product) return null;
        return {
          productId: line.productId,
          color: line.color,
          size: line.size,
          quantity: line.quantity,
          price: product.price,
        };
      })
      .filter((i): i is NonNullable<typeof i> => i !== null);

    const order = account.placeOrder({
      items,
      address: address!,
      paymentMethod,
      giftWrap: cart.giftWrap,
      giftMessage: cart.giftMessage || undefined,
      subtotal: cart.subtotal,
    });

    cart.clear();
    router.replace(`/commande-confirmee?order=${order.id}`);
  };

  return (
    <Screen>
      <PageHead
        title="Finaliser ma commande"
        description="Finalisez votre commande Vogue Retail."
        path="/checkout"
        noindex
      />

      <Container className="pt-14 pb-24">
        <Eyebrow>Commande</Eyebrow>
        <Heading level={1} className="font-display text-[32px] text-ink mt-3 mb-10">
          Finaliser ma commande
        </Heading>

        <View className="flex-col lg:flex-row gap-14">
          <View className="flex-1 gap-10">
            {/* Address */}
            <View className="gap-4">
              <Text className="font-sans-medium text-[13px] uppercase tracking-wide text-ink">
                1. Adresse de livraison
              </Text>

              {account.addresses.map((addr) => (
                <Pressable
                  key={addr.id}
                  onPress={() => {
                    setSelectedAddressId(addr.id);
                    setAddingAddress(false);
                  }}
                  className={`border p-4 gap-1 ${
                    selectedAddressId === addr.id && !addingAddress
                      ? "border-ink"
                      : "border-line"
                  }`}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selectedAddressId === addr.id && !addingAddress }}
                >
                  <Text className="font-sans-medium text-[13px] text-ink">{addr.label}</Text>
                  <Text className="font-sans text-[12px] text-stone">
                    {addr.fullName} · {addr.address}, {addr.city}
                  </Text>
                </Pressable>
              ))}

              {!addingAddress ? (
                <Pressable
                  onPress={() => setAddingAddress(true)}
                  className="border border-line border-dashed py-3 items-center"
                >
                  <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                    + Nouvelle adresse
                  </Text>
                </Pressable>
              ) : (
                <View className="border border-line p-4 gap-4">
                  <FormField
                    label="Nom de l'adresse"
                    value={newAddress.label}
                    onChangeText={(v) => setNewAddress({ ...newAddress, label: v })}
                  />
                  <FormField
                    label="Nom complet"
                    required
                    value={newAddress.fullName}
                    onChangeText={(v) => setNewAddress({ ...newAddress, fullName: v })}
                  />
                  <FormField
                    label="Téléphone"
                    required
                    value={newAddress.phone}
                    onChangeText={(v) => setNewAddress({ ...newAddress, phone: v })}
                    keyboardType="phone-pad"
                  />
                  <FormField
                    label="Adresse"
                    required
                    value={newAddress.address}
                    onChangeText={(v) => setNewAddress({ ...newAddress, address: v })}
                  />
                  <FormField
                    label="Ville"
                    required
                    value={newAddress.city}
                    onChangeText={(v) => setNewAddress({ ...newAddress, city: v })}
                  />
                </View>
              )}
            </View>

            <Rule />

            {/* Payment */}
            <View className="gap-4">
              <Text className="font-sans-medium text-[13px] uppercase tracking-wide text-ink">
                2. Paiement
              </Text>

              <Pressable
                onPress={() => setPaymentMethod("cod")}
                className={`border p-4 flex-row items-center gap-3 ${
                  paymentMethod === "cod" ? "border-ink" : "border-line"
                }`}
                accessibilityRole="radio"
                accessibilityState={{ checked: paymentMethod === "cod" }}
              >
                <Feather name="truck" size={16} color="#14110F" />
                <Text className="font-sans-medium text-[13px] text-ink">
                  Paiement à la livraison
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setPaymentMethod("card")}
                className={`border p-4 flex-row items-center gap-3 ${
                  paymentMethod === "card" ? "border-ink" : "border-line"
                }`}
                accessibilityRole="radio"
                accessibilityState={{ checked: paymentMethod === "card" }}
              >
                <Feather name="credit-card" size={16} color="#14110F" />
                <Text className="font-sans-medium text-[13px] text-ink">Carte bancaire</Text>
              </Pressable>

              {paymentMethod === "card" && (
                <View className="border border-line p-4 gap-4">
                  <FormField
                    label="Numéro de carte"
                    required
                    value={card.number}
                    onChangeText={(v) => setCard({ ...card, number: v })}
                    keyboardType="number-pad"
                    placeholder="0000 0000 0000 0000"
                  />
                  <View className="flex-row gap-4">
                    <FormField
                      label="Expiration"
                      required
                      value={card.expiry}
                      onChangeText={(v) => setCard({ ...card, expiry: v })}
                      placeholder="MM/AA"
                      containerClassName="flex-1"
                    />
                    <FormField
                      label="CVC"
                      required
                      value={card.cvc}
                      onChangeText={(v) => setCard({ ...card, cvc: v })}
                      keyboardType="number-pad"
                      placeholder="123"
                      containerClassName="flex-1"
                    />
                  </View>
                  <Text className="font-sans text-[11px] text-stone">
                    Environnement de démonstration — aucune donnée bancaire n'est transmise.
                  </Text>
                </View>
              )}
            </View>

            <Rule />

            {/* Gift wrap */}
            <View className="gap-3">
              <Pressable
                onPress={() => cart.setGiftWrap(!cart.giftWrap)}
                className="flex-row items-center gap-2.5"
                accessibilityRole="checkbox"
                accessibilityState={{ checked: cart.giftWrap }}
              >
                <View
                  className={`w-5 h-5 border items-center justify-center ${
                    cart.giftWrap ? "bg-ink border-ink" : "border-line"
                  }`}
                >
                  {cart.giftWrap && <Feather name="check" size={13} color="#F7F5F1" />}
                </View>
                <Text className="font-sans-medium text-[13px] text-ink">Emballage cadeau</Text>
              </Pressable>
              {cart.giftWrap && (
                <TextInput
                  value={cart.giftMessage}
                  onChangeText={cart.setGiftMessage}
                  placeholder="Votre message (optionnel)"
                  placeholderTextColor="#8A8378"
                  multiline
                  numberOfLines={3}
                  className="border border-line px-3 py-2 font-sans text-[13px] text-ink"
                  style={{ minHeight: 70, textAlignVertical: "top" }}
                />
              )}
            </View>

            {error && <Text className="font-sans text-[13px] text-brick">{error}</Text>}

            <PrimaryButton
              label={placing ? "Traitement…" : "Confirmer la commande"}
              onPress={placeOrder}
              disabled={placing}
            />
          </View>

          {/* Order summary */}
          <View className="w-full lg:w-[360px] gap-4">
            <Text className="font-sans-medium text-[13px] uppercase tracking-wide text-ink">
              Récapitulatif
            </Text>
            <View className="border border-line p-4 gap-4">
              {cart.lines.map((line) => {
                const product = getProduct(line.productId);
                if (!product) return null;
                const brand = getBrand(product.brand);
                return (
                  <View key={line.lineId} className="flex-row gap-3">
                    <View style={{ width: 56, height: 74 }} className="bg-cream">
                      <PlaceholderArt category={product.category} tone={product.tone} className="flex-1" />
                    </View>
                    <View className="flex-1 gap-0.5">
                      <Text className="font-sans text-[10px] uppercase text-stone">
                        {brand?.shortName}
                      </Text>
                      <Text className="font-sans-medium text-[12px] text-ink" numberOfLines={2}>
                        {product.name}
                      </Text>
                      <Text className="font-sans text-[11px] text-stone">
                        {line.color} · {line.size} · Qté {line.quantity}
                      </Text>
                    </View>
                    <Text
                      className="font-sans-medium text-[12px] text-ink"
                      style={{ fontVariant: ["tabular-nums"] }}
                    >
                      {formatMAD(product.price * line.quantity)}
                    </Text>
                  </View>
                );
              })}
              <Rule />
              <View className="flex-row justify-between">
                <Text className="font-sans-medium text-[13px] text-ink">Sous-total</Text>
                <Text
                  className="font-sans-medium text-[15px] text-ink"
                  style={{ fontVariant: ["tabular-nums"] }}
                >
                  {formatMAD(cart.subtotal)}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Container>
    </Screen>
  );
}
