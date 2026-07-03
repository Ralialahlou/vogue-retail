import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";
import { Screen } from "../components/Screen";
import { PageHead } from "../components/PageHead";
import { Container } from "../components/ui";

export default function NotFound() {
  return (
    <Screen>
      <PageHead
        title="Page introuvable"
        description="Cette page n'existe pas ou plus."
        path="/404"
      />
      <Container className="py-32 items-center">
        <Text className="font-display text-[48px] text-ink">404</Text>
        <Text className="font-sans text-[14px] text-stone mt-3 text-center max-w-[380px]">
          Cette page n'existe pas ou a été déplacée.
        </Text>
        <Link href="/" asChild>
          <Pressable className="mt-8 h-12 px-6 bg-ink items-center justify-center">
            <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-paper">
              Retour à l'accueil
            </Text>
          </Pressable>
        </Link>
      </Container>
    </Screen>
  );
}
