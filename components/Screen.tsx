import { ReactNode } from "react";
import { View, ScrollView } from "react-native";
import { BrandBar } from "./BrandBar";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function Screen({ children }: { children: ReactNode }) {
  return (
    <View className="flex-1 bg-paper">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <BrandBar />
        <Header />
        {children}
        <Footer />
      </ScrollView>
    </View>
  );
}
