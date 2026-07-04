import { useEffect, useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { loadJSON, saveJSON } from "../lib/storage";
import { NewsletterForm } from "./NewsletterForm";

const DISMISSED_KEY = "vogue-retail:newsletter-popup-dismissed";
const SHOW_DELAY_MS = 8000;

export function NewsletterPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadJSON<boolean>(DISMISSED_KEY, false).then((dismissed) => {
      if (dismissed || cancelled) return;
      const timer = setTimeout(() => {
        if (!cancelled) setVisible(true);
      }, SHOW_DELAY_MS);
      return () => clearTimeout(timer);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const dismiss = () => {
    setVisible(false);
    saveJSON(DISMISSED_KEY, true);
  };

  if (!visible) return null;

  return (
    <View
      style={{ position: "fixed" as any, top: 0, left: 0, right: 0, bottom: 0, zIndex: 200 }}
    >
      <Pressable
        onPress={dismiss}
        accessibilityLabel="Fermer"
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(20,17,15,0.55)" }}
      />
      <View
        className="bg-paper items-center"
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: [{ translateX: -220 }, { translateY: -180 }],
          width: 440,
          maxWidth: "92%",
          padding: 40,
        }}
      >
        <Pressable
          onPress={dismiss}
          accessibilityRole="button"
          accessibilityLabel="Fermer"
          hitSlop={8}
          style={{ position: "absolute", top: 16, right: 16 }}
        >
          <Feather name="x" size={18} color="#8A8378" />
        </Pressable>

        <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-stone">
          Restez informé(e)
        </Text>
        <Text className="font-display text-[26px] text-ink mt-3 text-center">
          -10% sur votre première commande
        </Text>
        <Text className="font-sans text-[13px] text-stone mt-3 text-center max-w-[320px]">
          Inscrivez-vous à la newsletter Vogue Retail pour recevoir nos nouveautés, ventes
          privées et offres exclusives.
        </Text>

        <NewsletterForm className="w-full mt-6" />

        <Pressable onPress={dismiss} accessibilityRole="button" className="mt-4">
          <Text className="font-sans text-[12px] text-stone underline">Non merci</Text>
        </Pressable>
      </View>
    </View>
  );
}
