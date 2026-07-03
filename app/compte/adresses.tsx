import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { Screen } from "../../components/Screen";
import { PageHead } from "../../components/PageHead";
import {
  Container,
  Eyebrow,
  Heading,
  FormField,
  PrimaryButton,
  SecondaryButton,
} from "../../components/ui";
import { AccountShell } from "../../components/AccountShell";
import { useAccount } from "../../context/AccountContext";
import { Address } from "../../data/account-types";

type FormMode = "new" | string | null;

const EMPTY_FORM = { label: "", fullName: "", phone: "", address: "", city: "" };

export default function Adresses() {
  const account = useAccount();
  const [mode, setMode] = useState<FormMode>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  if (!account.isLoggedIn) {
    return (
      <Screen>
        <PageHead
          title="Mes adresses"
          description="Gérez vos adresses de livraison Vogue Retail."
          path="/compte/adresses"
          noindex
        />
        <Container className="py-24">
          <Text className="font-sans text-[14px] text-stone">
            Vous devez créer un compte pour gérer vos adresses.
          </Text>
          <Link href="/compte" className="mt-4 font-sans text-[13px] text-ink underline">
            Retour au compte
          </Link>
        </Container>
      </Screen>
    );
  }

  const startEdit = (address: Address) => {
    setForm({
      label: address.label,
      fullName: address.fullName,
      phone: address.phone,
      address: address.address,
      city: address.city,
    });
    setMode(address.id);
  };

  const startNew = () => {
    setForm(EMPTY_FORM);
    setMode("new");
  };

  const cancel = () => {
    setMode(null);
    setForm(EMPTY_FORM);
  };

  const submit = () => {
    if (!form.fullName.trim() || !form.address.trim() || !form.city.trim()) return;
    if (mode === "new") {
      account.addAddress(form);
    } else if (mode) {
      account.updateAddress(mode, form);
    }
    cancel();
  };

  return (
    <Screen>
      <PageHead
        title="Mes adresses"
        description="Gérez vos adresses de livraison Vogue Retail."
        path="/compte/adresses"
        noindex
      />

      <Container className="pt-14 pb-24">
        <Eyebrow>Espace client</Eyebrow>
        <Heading level={1} className="font-display text-[32px] md:text-[40px] text-ink mt-3 mb-10">
          Mon compte
        </Heading>

        <AccountShell>
        <View className="max-w-[560px] gap-4">
        <Heading level={2} className="font-display text-[24px] text-ink mb-2">
          Mes adresses
        </Heading>
          {account.addresses.map((address) => (
            <View key={address.id} className="border border-line p-4 gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="font-sans-medium text-[13px] text-ink">{address.label}</Text>
                {address.isDefault && (
                  <View className="bg-forest/10 px-2 py-0.5">
                    <Text className="font-sans-medium text-[10px] uppercase tracking-wide text-forest">
                      Par défaut
                    </Text>
                  </View>
                )}
              </View>
              <Text className="font-sans text-[13px] text-ink">{address.fullName}</Text>
              <Text className="font-sans text-[13px] text-stone">{address.address}</Text>
              <Text className="font-sans text-[13px] text-stone">{address.city}</Text>
              <Text className="font-sans text-[13px] text-stone">{address.phone}</Text>

              <View className="flex-row flex-wrap gap-x-5 gap-y-1 mt-2">
                {!address.isDefault && (
                  <Pressable
                    onPress={() => account.setDefaultAddress(address.id)}
                    accessibilityRole="button"
                  >
                    <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-ink underline">
                      Définir par défaut
                    </Text>
                  </Pressable>
                )}
                <Pressable onPress={() => startEdit(address)} accessibilityRole="button">
                  <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-ink underline">
                    Modifier
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => account.deleteAddress(address.id)}
                  accessibilityRole="button"
                >
                  <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-brick underline">
                    Supprimer
                  </Text>
                </Pressable>
              </View>
            </View>
          ))}

          {mode ? (
            <View className="border border-line p-4 gap-4">
              <FormField
                label="Nom de l'adresse (ex. Domicile)"
                required
                value={form.label}
                onChangeText={(v) => setForm({ ...form, label: v })}
              />
              <FormField
                label="Nom complet"
                required
                value={form.fullName}
                onChangeText={(v) => setForm({ ...form, fullName: v })}
              />
              <FormField
                label="Téléphone"
                required
                value={form.phone}
                onChangeText={(v) => setForm({ ...form, phone: v })}
                keyboardType="phone-pad"
              />
              <FormField
                label="Adresse"
                required
                value={form.address}
                onChangeText={(v) => setForm({ ...form, address: v })}
              />
              <FormField
                label="Ville"
                required
                value={form.city}
                onChangeText={(v) => setForm({ ...form, city: v })}
              />
              <View className="flex-row gap-3">
                <PrimaryButton label="Enregistrer" onPress={submit} className="flex-1" />
                <SecondaryButton label="Annuler" onPress={cancel} className="flex-1" />
              </View>
            </View>
          ) : (
            <Pressable
              onPress={startNew}
              accessibilityRole="button"
              className="border border-line border-dashed py-4 items-center"
            >
              <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                + Ajouter une adresse
              </Text>
            </Pressable>
          )}
        </View>
        </AccountShell>
      </Container>
    </Screen>
  );
}
