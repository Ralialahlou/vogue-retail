import { useState } from "react";
import { View, Text } from "react-native";
import { Link } from "expo-router";
import { Screen } from "../../components/Screen";
import { PageHead } from "../../components/PageHead";
import { Container, Eyebrow, Heading, FormField, PrimaryButton } from "../../components/ui";
import { AccountShell } from "../../components/AccountShell";
import { useAccount } from "../../context/AccountContext";

export default function Informations() {
  const account = useAccount();
  const profile = account.profile;
  const [fullName, setFullName] = useState(profile?.fullName ?? "");
  const [email, setEmail] = useState(profile?.email ?? "");
  const [phone, setPhone] = useState(profile?.phone ?? "");
  const [saved, setSaved] = useState(false);

  if (!profile) {
    return (
      <Screen>
        <PageHead
          title="Mes informations"
          description="Modifiez vos informations personnelles."
          path="/compte/informations"
          noindex
        />
        <Container className="py-24">
          <Text className="font-sans text-[14px] text-stone">
            Vous devez créer un compte pour accéder à cette page.
          </Text>
          <Link href="/compte" className="mt-4 font-sans text-[13px] text-ink underline">
            Retour au compte
          </Link>
        </Container>
      </Screen>
    );
  }

  const save = () => {
    account.updateProfile({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
    });
    setSaved(true);
  };

  return (
    <Screen>
      <PageHead
        title="Mes informations"
        description="Modifiez vos informations personnelles."
        path="/compte/informations"
        noindex
      />

      <Container className="pt-14 pb-24">
        <Eyebrow>Espace client</Eyebrow>
        <Heading level={1} className="font-display text-[32px] md:text-[40px] text-ink mt-3 mb-10">
          Mon compte
        </Heading>

        <AccountShell>
          <View className="max-w-[440px] gap-5">
            <Heading level={2} className="font-display text-[24px] text-ink mb-2">
              Mes informations
            </Heading>
            <FormField label="Nom complet" required value={fullName} onChangeText={setFullName} />
            <FormField
              label="E-mail"
              required
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <FormField
              label="Téléphone"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
            <PrimaryButton
              label={saved ? "Modifications enregistrées" : "Enregistrer"}
              onPress={save}
            />
          </View>
        </AccountShell>
      </Container>
    </Screen>
  );
}
