import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Product, availabilityForProduct } from "../data/products";
import { Rule } from "./ui";

export function StoreAvailability({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const availability = availabilityForProduct(product);
  const inStockCount = availability.filter((a) => a.inStock).length;

  const casablanca = availability.filter((a) => a.city === "Casablanca");
  const otherCities = availability.filter((a) => a.city !== "Casablanca");

  const grouped = otherCities.reduce<Record<string, typeof availability>>((acc, item) => {
    acc[item.city] = acc[item.city] ? [...acc[item.city], item] : [item];
    return acc;
  }, {});

  return (
    <View className="border border-line">
      <Pressable
        onPress={() => setOpen((v) => !v)}
        className="flex-row items-center justify-between px-4 py-3.5"
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
      >
        <View className="flex-row items-center gap-2.5">
          <Feather name="map-pin" size={16} color="#14110F" />
          <Text className="font-sans-medium text-[13px] text-ink">
            Disponible en magasin
          </Text>
          <Text className="font-sans text-[12px] text-stone">
            ({inStockCount}/{availability.length} boutiques)
          </Text>
        </View>
        <Feather name={open ? "chevron-up" : "chevron-down"} size={16} color="#14110F" />
      </Pressable>

      {open && (
        <View className="px-4 pb-4 gap-4">
          <Rule />

          <View className="gap-2">
            <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-stone">
              Casablanca
            </Text>
            {casablanca.map((s) => (
              <StoreRow key={s.storeId} name={s.storeName} inStock={s.inStock} />
            ))}
          </View>

          {Object.entries(grouped).map(([city, items]) => (
            <View key={city} className="gap-2">
              <Text className="font-sans-medium text-[11px] uppercase tracking-wide text-stone">
                {city}
              </Text>
              {items.map((s) => (
                <StoreRow key={s.storeId} name={s.storeName} inStock={s.inStock} />
              ))}
            </View>
          ))}

          <Text className="font-sans text-[11px] text-stone leading-4">
            Disponibilité indicative, mise à jour quotidiennement. Confirmez auprès de la
            boutique avant votre visite.
          </Text>
        </View>
      )}
    </View>
  );
}

function StoreRow({ name, inStock }: { name: string; inStock: boolean }) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="font-sans text-[13px] text-ink">{name}</Text>
      <View className="flex-row items-center gap-2">
        <View
          className={`w-1.5 h-1.5 rounded-full ${inStock ? "bg-forest" : "bg-brick"}`}
        />
        <Text className={`font-sans text-[12px] ${inStock ? "text-forest" : "text-brick"}`}>
          {inStock ? "En stock" : "Non disponible"}
        </Text>
      </View>
    </View>
  );
}
