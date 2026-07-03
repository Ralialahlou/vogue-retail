import { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { Link, usePathname } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Container } from "./ui";
import { departments } from "../data/departments";
import { categoriesForDepartment, Department } from "../data/products";
import { groupCategories } from "../lib/filters";
import { useCart } from "../context/CartContext";
import { SearchOverlay } from "./SearchOverlay";

const QUICK_LINKS = [
  { href: "/nouveautes" as const, label: "Nouveautés" },
  { href: "/meilleures-ventes" as const, label: "Meilleures ventes" },
];
const INSTITUTIONAL_LINKS = [
  { href: "/vogue-retail-group" as const, label: "Vogue Retail Group" },
  { href: "/boutiques" as const, label: "Boutiques" },
];

type MenuKey = Department;

function NavButton({
  label,
  active,
  open,
  onPress,
}: {
  label: string;
  active: boolean;
  open: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      className="flex-row items-center gap-1"
    >
      <Text
        className={`font-sans-medium text-[13px] uppercase tracking-wide ${
          open || active ? "text-ink" : "text-stone"
        }`}
      >
        {label}
      </Text>
      <Feather name={open ? "chevron-up" : "chevron-down"} size={12} color="#8A8378" />
    </Pressable>
  );
}

function CartBagIcon({
  onPress,
  count,
  size = 18,
}: {
  onPress: () => void;
  count: number;
  size?: number;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Panier${count > 0 ? ` (${count} article${count > 1 ? "s" : ""})` : ""}`}
      style={{ position: "relative" }}
      hitSlop={4}
    >
      <Feather name="shopping-bag" size={size} color="#14110F" />
      {count > 0 && (
        <View
          className="bg-ink items-center justify-center"
          style={{
            position: "absolute",
            top: -6,
            right: -8,
            minWidth: 16,
            height: 16,
            borderRadius: 8,
            paddingHorizontal: 3,
          }}
        >
          <Text className="text-paper font-sans-medium" style={{ fontSize: 9 }}>
            {count}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

export function Header() {
  const pathname = usePathname();
  const cart = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<MenuKey | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const toggleMenu = (key: MenuKey) => {
    setSearchOpen(false);
    setOpenMenu((v) => (v === key ? null : key));
  };
  const toggleSearch = () => {
    setOpenMenu(null);
    setSearchOpen((v) => !v);
  };

  return (
    <View className="border-b border-line bg-paper/95 relative z-50">
      <Container className="flex-row items-center justify-between h-[76px]">
        <Link href="/" asChild>
          <Pressable className="flex-row items-baseline gap-2" accessibilityRole="link">
            <Text className="font-display text-[22px] text-ink">Vogue</Text>
            <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-stone">
              Retail
            </Text>
          </Pressable>
        </Link>

        <View className="hidden md:flex flex-row items-center gap-7">
          {departments.map((dept) => (
            <NavButton
              key={dept.slug}
              label={dept.label}
              active={pathname === `/departement/${dept.slug}`}
              open={openMenu === dept.slug}
              onPress={() => toggleMenu(dept.slug)}
            />
          ))}

          <View className="w-px h-4 bg-line" />

          {QUICK_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} asChild>
                <Pressable accessibilityRole="link">
                  <Text
                    className={`font-sans-medium text-[13px] uppercase tracking-wide ${
                      active ? "text-ink" : "text-stone"
                    }`}
                  >
                    {link.label}
                  </Text>
                </Pressable>
              </Link>
            );
          })}
        </View>

        <View className="hidden md:flex flex-row items-center gap-5">
          <Pressable
            onPress={toggleSearch}
            accessibilityRole="button"
            accessibilityLabel="Rechercher"
            accessibilityState={{ expanded: searchOpen }}
          >
            <Feather name="search" size={18} color="#14110F" />
          </Pressable>
          <Link href="/boutiques" asChild>
            <Pressable accessibilityRole="link" accessibilityLabel="Nos boutiques">
              <Feather name="map-pin" size={18} color="#14110F" />
            </Pressable>
          </Link>
          <Link href="/compte" asChild>
            <Pressable accessibilityRole="link" accessibilityLabel="Mon compte">
              <Feather name="user" size={18} color="#14110F" />
            </Pressable>
          </Link>
          <CartBagIcon onPress={cart.openCart} count={cart.itemCount} />
        </View>

        <View className="md:hidden flex-row items-center gap-4">
          <Pressable
            onPress={toggleSearch}
            accessibilityRole="button"
            accessibilityLabel="Rechercher"
          >
            <Feather name="search" size={20} color="#14110F" />
          </Pressable>
          <CartBagIcon onPress={cart.openCart} count={cart.itemCount} size={20} />
          <Pressable
            className="p-1"
            onPress={() => {
              setSearchOpen(false);
              setMobileOpen((v) => !v);
            }}
            accessibilityRole="button"
            accessibilityLabel={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            hitSlop={8}
          >
            <Feather name={mobileOpen ? "x" : "menu"} size={22} color="#14110F" />
          </Pressable>
        </View>
      </Container>

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}

      {/* Desktop mega-menu */}
      {openMenu && (
        <>
          <Pressable
            className="hidden md:flex"
            style={{ position: "fixed", top: 76, left: 0, right: 0, bottom: 0, zIndex: 40 }}
            onPress={() => setOpenMenu(null)}
            accessibilityLabel="Fermer le menu"
          />
          <View className="hidden md:flex absolute top-[76px] left-0 right-0 bg-paper border-b border-line z-50">
            <Container className="flex-row py-10 gap-16">
              <View className="gap-3 min-w-[160px]">
                <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-stone">
                  Catégories
                </Text>
                <Link href={`/departement/${openMenu}`} asChild>
                  <Pressable onPress={() => setOpenMenu(null)} accessibilityRole="link">
                    <Text className="font-sans-medium text-[13px] text-ink py-1">
                      Voir tout {departments.find((d) => d.slug === openMenu)?.label}
                    </Text>
                  </Pressable>
                </Link>
              </View>
              <View className="flex-row flex-wrap gap-x-14 gap-y-6 flex-1">
                {groupCategories(categoriesForDepartment(openMenu as Department)).map(
                  ({ group, categories }) => (
                    <View key={group} className="gap-2 min-w-[150px]">
                      <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-stone">
                        {group}
                      </Text>
                      {categories.map((cat) => (
                        <Link
                          key={cat}
                          href={`/departement/${openMenu}?category=${encodeURIComponent(cat)}`}
                          asChild
                        >
                          <Pressable onPress={() => setOpenMenu(null)} accessibilityRole="link">
                            <Text className="font-sans text-[13px] text-ink py-1">{cat}</Text>
                          </Pressable>
                        </Link>
                      ))}
                    </View>
                  )
                )}
              </View>
            </Container>
          </View>
        </>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <View className="md:hidden absolute top-[76px] left-0 right-0 bottom-0 bg-paper border-b border-line">
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 24, gap: 4 }}
          showsVerticalScrollIndicator={false}
        >
          {departments.map((dept) => (
            <View key={dept.slug} className="border-b border-line">
              <Pressable
                onPress={() =>
                  setOpenMobileMenu((v) => (v === dept.slug ? null : dept.slug))
                }
                className="flex-row items-center justify-between py-3"
                accessibilityRole="button"
                accessibilityState={{ expanded: openMobileMenu === dept.slug }}
              >
                <Text className="font-sans-medium text-[15px] uppercase tracking-wide text-ink">
                  {dept.label}
                </Text>
                <Feather
                  name={openMobileMenu === dept.slug ? "chevron-up" : "chevron-down"}
                  size={16}
                  color="#14110F"
                />
              </Pressable>
              {openMobileMenu === dept.slug && (
                <View className="pb-3 gap-2.5 pl-2">
                  <Link href={`/departement/${dept.slug}`} asChild>
                    <Pressable onPress={() => setMobileOpen(false)} accessibilityRole="link">
                      <Text className="font-sans-medium text-[13px] text-ink">
                        Voir tout {dept.label}
                      </Text>
                    </Pressable>
                  </Link>
                  {groupCategories(categoriesForDepartment(dept.slug)).map(
                    ({ group, categories }) => (
                      <View key={group} className="gap-2 mt-1">
                        <Text className="font-sans-medium text-[10px] uppercase tracking-widest2 text-stone">
                          {group}
                        </Text>
                        {categories.map((cat) => (
                          <Link
                            key={cat}
                            href={`/departement/${dept.slug}?category=${encodeURIComponent(cat)}`}
                            asChild
                          >
                            <Pressable onPress={() => setMobileOpen(false)} accessibilityRole="link">
                              <Text className="font-sans text-[13px] text-stone">{cat}</Text>
                            </Pressable>
                          </Link>
                        ))}
                      </View>
                    )
                  )}
                </View>
              )}
            </View>
          ))}

          <View className="pt-3 gap-3">
            {QUICK_LINKS.map((link) => (
              <Link key={link.href} href={link.href} asChild>
                <Pressable onPress={() => setMobileOpen(false)} accessibilityRole="link">
                  <Text className="font-sans-medium text-[15px] uppercase tracking-wide text-ink py-1">
                    {link.label}
                  </Text>
                </Pressable>
              </Link>
            ))}
          </View>

          <View className="pt-3 gap-3 border-t border-line mt-2">
            {INSTITUTIONAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} asChild>
                <Pressable onPress={() => setMobileOpen(false)} accessibilityRole="link">
                  <Text className="font-sans-medium text-[15px] uppercase tracking-wide text-ink py-1">
                    {link.label}
                  </Text>
                </Pressable>
              </Link>
            ))}
          </View>
        </ScrollView>
        </View>
      )}
    </View>
  );
}
