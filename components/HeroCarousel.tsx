import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { Link, Href } from "expo-router";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

interface Slide {
  eyebrow: string;
  title: string;
  cta: string;
  href: Href;
  tones: [string, string, string];
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}

// Graduated, painterly backdrops (light → accent → deep) rather than a flat
// duotone — the way an editorial shoot lights a paper backdrop — in the
// spirit of ASOS/Revolve/Net-a-Porter hero banners.
const SLIDES: Slide[] = [
  {
    eyebrow: "Nouveau shipment",
    title: "La collection du moment",
    cta: "Découvrir les nouveautés",
    href: "/nouveautes",
    tones: ["#E6D5B8", "#9C7A3C", "#5F4924"],
    icon: "star-four-points-outline",
  },
  {
    eyebrow: "Les incontournables",
    title: "Nos meilleures ventes",
    cta: "Voir les meilleures ventes",
    href: "/meilleures-ventes",
    tones: ["#D9C2B8", "#8C4A3B", "#4E241A"],
    icon: "fire",
  },
  {
    eyebrow: "Vestiaire féminin",
    title: "Femme",
    cta: "Découvrir la collection Femme",
    href: "/departement/femme",
    tones: ["#E2D0CD", "#6E2A34", "#430F17"],
    icon: "human-female",
  },
  {
    eyebrow: "Vestiaire masculin",
    title: "Homme",
    cta: "Découvrir la collection Homme",
    href: "/departement/homme",
    tones: ["#D2D6C9", "#3F5D45", "#223428"],
    icon: "tie",
  },
];

const AUTO_ADVANCE_MS = 6000;

function SlideBackground({
  tones,
  icon,
}: {
  tones: [string, string, string];
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}) {
  return (
    <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
      <LinearGradient
        colors={tones}
        locations={[0, 0.55, 1]}
        start={{ x: 0.15, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <View
        style={{ position: "absolute", top: -40, right: -30 }}
        pointerEvents="none"
      >
        <MaterialCommunityIcons name={icon} size={280} color="rgba(255,255,255,0.14)" />
      </View>
      {/* Bottom-left scrim so the caption stays legible over any tone. */}
      <LinearGradient
        colors={["rgba(20,17,15,0)", "rgba(20,17,15,0.55)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <LinearGradient
        colors={["rgba(20,17,15,0.35)", "rgba(20,17,15,0)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.6, y: 0 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />
    </View>
  );
}

export function HeroCarousel() {
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const next = (indexRef.current + 1) % SLIDES.length;
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [width]);

  const onMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    indexRef.current = next;
    setIndex(next);
  };

  const goTo = (i: number) => {
    scrollRef.current?.scrollTo({ x: i * width, animated: true });
    indexRef.current = i;
    setIndex(i);
  };

  return (
    <View style={{ height: 560 }}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumEnd}
        accessibilityLabel="Bannières promotionnelles"
      >
        {SLIDES.map((slide) => (
          <View key={slide.title} style={{ width, height: 560 }}>
            <SlideBackground tones={slide.tones} icon={slide.icon} />

            <View
              style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}
              className="px-6 md:px-16 pb-16 md:pb-20"
              pointerEvents="box-none"
            >
              <View style={{ maxWidth: 480 }}>
                <Text className="font-sans-medium text-[11px] uppercase tracking-widest2 text-paper/80">
                  {slide.eyebrow}
                </Text>
                <Text className="font-display text-[34px] md:text-[48px] text-paper mt-3 leading-tight">
                  {slide.title}
                </Text>
                <Link href={slide.href} asChild>
                  <Pressable
                    className="flex-row items-center gap-2 mt-6 h-12 px-6 bg-paper self-start"
                    accessibilityRole="link"
                  >
                    <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
                      {slide.cta}
                    </Text>
                    <Feather name="arrow-right" size={13} color="#14110F" />
                  </Pressable>
                </Link>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      <View className="flex-row gap-2" style={{ position: "absolute", bottom: 20, right: 24 }}>
        {SLIDES.map((slide, i) => (
          <Pressable
            key={slide.title}
            onPress={() => goTo(i)}
            accessibilityRole="button"
            accessibilityLabel={`Voir la bannière ${i + 1}`}
            hitSlop={8}
          >
            <View
              className={i === index ? "bg-paper" : "bg-paper/40"}
              style={{ width: i === index ? 20 : 6, height: 6, borderRadius: 3 }}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
}
