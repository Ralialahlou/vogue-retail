import { useState } from "react";
import { View, Text } from "react-native";
import { Screen } from "../../components/Screen";
import { PageHead } from "../../components/PageHead";
import { Container, Eyebrow, Heading, Rule, FormField, PrimaryButton } from "../../components/ui";
import { AccountShell } from "../../components/AccountShell";
import { useAccount } from "../../context/AccountContext";

export default function Compte() {
  const account = useAccount();

  return (
    <Screen>
      <PageHead
        title="Mon compte"
        description="Gérez votre compte Vogue Retail : commandes, adresses et informations."
        path="/compte"
        noindex
      />

      {account.isLoggedIn ? (
        <Container className="pt-14 pb-24">
          <Eyebrow>Espace client</Eyebrow>
          <Heading level={1} className="font-display text-[32px] md:text-[40px] text-ink mt-3 mb-10">
            Mon compte
          </Heading>
          <AccountShell>
            <AccountOverview />
          </AccountShell>
        </Container>
      ) : (
        <Container className="pt-14 pb-24 items-center">
          <View className="w-full max-w-[440px] items-center">
            <Eyebrow>Espace client</Eyebrow>
            <Heading
              level={1}
              className="font-display text-[32px] md:text-[40px] text-ink mt-3 mb-10 text-center"
            >
              Mon compte
            </Heading>
            <CreateAccountForm />
          </View>
        </Container>
      )}
    </Screen>
  );
}

function CreateAccountForm() {
  const account = useAccount();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});

  const submit = () => {
    const nextErrors: typeof errors = {};
    if (!fullName.trim()) nextErrors.fullName = "Merci d'indiquer votre nom complet.";
    if (!email.trim() || !email.includes("@")) nextErrors.email = "Adresse e-mail invalide.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    account.createAccount({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
    });
  };

  return (
    <View className="w-full gap-5">
      <Text className="font-sans text-[14px] text-stone leading-5 text-center">
        Créez votre compte pour suivre vos commandes, enregistrer vos adresses et retrouver
        votre liste d'envies.
      </Text>
      <FormField
        label="Nom complet"
        required
        value={fullName}
        onChangeText={setFullName}
        error={errors.fullName}
        autoComplete="name"
      />
      <FormField
        label="E-mail"
        required
        value={email}
        onChangeText={setEmail}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <FormField
        label="Téléphone (optionnel)"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        autoComplete="tel"
      />
      <PrimaryButton label="Créer mon compte" onPress={submit} />
    </View>
  );
}

function AccountOverview() {
  const account = useAccount();
  const profile = account.profile!;

  return (
    <View className="gap-6 max-w-[520px]">
      <View className="gap-2">
        <Eyebrow>Bonjour</Eyebrow>
        <Text className="font-display text-[24px] text-ink">{profile.fullName}</Text>
        <Text className="font-sans text-[13px] text-stone">{profile.email}</Text>
        {profile.phone ? (
          <Text className="font-sans text-[13px] text-stone">{profile.phone}</Text>
        ) : null}
      </View>

      <Rule />

      <View className="flex-row flex-wrap gap-x-10 gap-y-6">
        <View>
          <Text className="font-display text-[28px] text-ink">{account.orders.length}</Text>
          <Text className="font-sans text-[12px] text-stone mt-1">
            Commande{account.orders.length > 1 ? "s" : ""}
          </Text>
        </View>
        <View>
          <Text className="font-display text-[28px] text-ink">{account.addresses.length}</Text>
          <Text className="font-sans text-[12px] text-stone mt-1">
            Adresse{account.addresses.length > 1 ? "s" : ""} enregistrée
            {account.addresses.length > 1 ? "s" : ""}
          </Text>
        </View>
      </View>
    </View>
  );
}
