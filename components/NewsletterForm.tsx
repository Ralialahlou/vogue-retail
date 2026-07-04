import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useToast } from "../context/ToastContext";
import { saveJSON, loadJSON } from "../lib/storage";

const SUBSCRIBERS_KEY = "vogue-retail:newsletter-subscribers";

interface NewsletterFormProps {
  variant?: "dark" | "light";
  className?: string;
}

export function NewsletterForm({ variant = "light", className = "" }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useToast();

  const dark = variant === "dark";

  const submit = async () => {
    if (!email.trim() || !email.includes("@")) return;
    const existing = await loadJSON<string[]>(SUBSCRIBERS_KEY, []);
    if (!existing.includes(email)) {
      await saveJSON(SUBSCRIBERS_KEY, [...existing, email]);
    }
    setSubscribed(true);
    showToast("Merci, vous êtes inscrit(e) à la newsletter !");
  };

  if (subscribed) {
    return (
      <View className={`flex-row items-center gap-2.5 ${className}`}>
        <Feather name="check" size={15} color={dark ? "#F7F5F1" : "#3F5D45"} />
        <Text className={`font-sans text-[13px] ${dark ? "text-paper" : "text-ink"}`}>
          Merci ! Vous recevrez bientôt nos actualités.
        </Text>
      </View>
    );
  }

  return (
    <View className={`flex-row gap-2.5 ${className}`}>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Votre adresse e-mail"
        placeholderTextColor={dark ? "rgba(247,245,241,0.5)" : "#8A8378"}
        keyboardType="email-address"
        autoCapitalize="none"
        onSubmitEditing={submit}
        className={`flex-1 border px-3.5 font-sans text-[14px] ${
          dark ? "border-paper/40 text-paper" : "border-line text-ink"
        }`}
        style={{ height: 48 }}
      />
      <Pressable
        onPress={submit}
        accessibilityRole="button"
        className={`items-center justify-center px-6 ${dark ? "bg-paper" : "bg-ink"}`}
        style={{ height: 48 }}
      >
        <Text
          className={`font-sans-medium text-[12px] uppercase tracking-wide ${
            dark ? "text-ink" : "text-paper"
          }`}
        >
          S'inscrire
        </Text>
      </Pressable>
    </View>
  );
}
