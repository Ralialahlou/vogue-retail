import { ReactNode } from "react";
import { View, Text, Pressable } from "react-native";
import { Link, usePathname, router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useAccount } from "../context/AccountContext";

const TABS: { href: "/compte" | "/compte/informations" | "/compte/commandes" | "/compte/adresses" | "/compte/liste-envies"; icon: keyof typeof Feather.glyphMap; label: string }[] = [
  { href: "/compte", icon: "grid", label: "Vue d'ensemble" },
  { href: "/compte/informations", icon: "user", label: "Mes informations" },
  { href: "/compte/commandes", icon: "package", label: "Mes commandes" },
  { href: "/compte/adresses", icon: "map-pin", label: "Mes adresses" },
  { href: "/compte/liste-envies", icon: "heart", label: "Ma liste d'envies" },
];

export function AccountShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const account = useAccount();

  const isActive = (href: string) =>
    href === "/compte" ? pathname === "/compte" : pathname.startsWith(href);

  return (
    <View className="flex-col md:flex-row gap-10 md:gap-14">
      <View className="w-full md:w-[220px]">
        <View className="md:border-r md:border-line md:pr-6">
          {TABS.map((tab) => {
            const active = isActive(tab.href);
            return (
              <Link key={tab.href} href={tab.href} asChild>
                <Pressable
                  accessibilityRole="link"
                  accessibilityState={{ selected: active }}
                  className={`flex-row items-center gap-3 py-3 border-b border-line md:border-b-0 md:py-2.5 ${
                    active ? "md:border-l-2 md:border-ink md:pl-4 md:-ml-[18px]" : "md:pl-4"
                  }`}
                >
                  <Feather name={tab.icon} size={15} color={active ? "#14110F" : "#8A8378"} />
                  <Text
                    className={`font-sans-medium text-[13px] uppercase tracking-wide ${
                      active ? "text-ink" : "text-stone"
                    }`}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              </Link>
            );
          })}

          <Pressable
            onPress={() => {
              account.logout();
              router.replace("/compte");
            }}
            accessibilityRole="button"
            className="flex-row items-center gap-3 pt-6 mt-3 border-t border-line md:pl-4"
          >
            <Feather name="log-out" size={15} color="#8C4A3B" />
            <Text className="font-sans-medium text-[13px] uppercase tracking-wide text-brick">
              Se déconnecter
            </Text>
          </Pressable>
        </View>
      </View>

      <View className="flex-1">{children}</View>
    </View>
  );
}
