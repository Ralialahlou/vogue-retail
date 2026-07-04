import "./global.css";
import { useEffect } from "react";
import { Platform } from "react-native";
import { Stack } from "expo-router";
import Head from "expo-router/head";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "@expo-google-fonts/bodoni-moda";
import {
  Jost_300Light,
  Jost_400Regular,
  Jost_500Medium,
  Jost_600SemiBold,
} from "@expo-google-fonts/jost";
import {
  BodoniModa_400Regular,
  BodoniModa_500Medium,
  BodoniModa_600SemiBold,
  BodoniModa_400Regular_Italic,
} from "@expo-google-fonts/bodoni-moda";
import { CartProvider } from "../context/CartContext";
import { WishlistProvider } from "../context/WishlistContext";
import { AccountProvider } from "../context/AccountContext";
import { ToastProvider } from "../context/ToastContext";
import { CartDrawer } from "../components/CartDrawer";
import { Toast } from "../components/Toast";
import { NewsletterPopup } from "../components/NewsletterPopup";

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    BodoniModa_400Regular,
    BodoniModa_500Medium,
    BodoniModa_600SemiBold,
    BodoniModa_400Regular_Italic,
    Jost_300Light,
    Jost_400Regular,
    Jost_500Medium,
    Jost_600SemiBold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded]);

  // On native, hold the splash screen until fonts are ready. On web, render
  // immediately so static export can produce real content and metadata —
  // fonts swap in via font-display once loaded (standard web FOUT).
  if (Platform.OS !== "web" && !fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <Head>
        <html lang="fr-MA" />
      </Head>
      <AccountProvider>
        <WishlistProvider>
          <CartProvider>
            <ToastProvider>
              <Stack screenOptions={{ headerShown: false }} />
              <CartDrawer />
              <Toast />
              <NewsletterPopup />
            </ToastProvider>
          </CartProvider>
        </WishlistProvider>
      </AccountProvider>
    </SafeAreaProvider>
  );
}
