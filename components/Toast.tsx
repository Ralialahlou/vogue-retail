import { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useToast } from "../context/ToastContext";

function ToastBubble({ message }: { message: string }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start();
  }, [opacity, translateY]);

  return (
    <Animated.View
      style={{ opacity, transform: [{ translateY }] }}
      className="flex-row items-center gap-2.5 bg-ink px-4 py-3"
    >
      <Feather name="check" size={14} color="#F7F5F1" />
      <Text className="font-sans-medium text-[13px] text-paper">{message}</Text>
    </Animated.View>
  );
}

export function Toast() {
  const { toast } = useToast();

  return (
    <View
      pointerEvents="none"
      style={{
        position: "fixed" as any,
        left: 0,
        right: 0,
        bottom: 28,
        zIndex: 10000,
        alignItems: "center",
      }}
    >
      {toast && <ToastBubble key={toast.key} message={toast.message} />}
    </View>
  );
}
