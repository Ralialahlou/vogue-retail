import { View, Text, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { categoryVisual } from "../lib/categoryVisuals";

interface PlaceholderArtProps {
  category: string;
  tone?: number;
  /** Small corner label for gallery angles, e.g. "Face" / "Dos". */
  caption?: string;
  /** Small thumbnails (search results, cart lines, order rows) — suppresses the icon watermark. */
  compact?: boolean;
  className?: string;
  /** A real photo, when we have one — renders in place of the illustrated gradient. */
  image?: any;
}

export function PlaceholderArt({
  category,
  tone = 0,
  caption,
  compact = false,
  className,
  image,
}: PlaceholderArtProps) {
  const { icon, tones, accent } = categoryVisual(category);
  const variant = tone % 4;
  const angle = [
    { start: { x: 0.15, y: -0.1 }, end: { x: 0.85, y: 1.1 } },
    { start: { x: -0.1, y: 0.05 }, end: { x: 1.1, y: 0.95 } },
    { start: { x: 1.1, y: -0.1 }, end: { x: -0.1, y: 1.1 } },
    { start: { x: 0.5, y: -0.15 }, end: { x: 0.5, y: 1.15 } },
  ][variant];
  const iconRotation = variant * 6 - 9;

  return (
    <View className={className} style={{ overflow: "hidden" }}>
      {image ? (
        <View style={{ flex: 1 }}>
          <Image
            source={image}
            resizeMode="cover"
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, width: "100%", height: "100%" }}
          />
          {!compact && caption && (
            <View
              style={{ position: "absolute", left: 10, bottom: 10 }}
              className="bg-ink/70 px-2.5 py-1"
            >
              <Text className="font-sans-medium text-paper text-[10px] uppercase tracking-wide">
                {caption}
              </Text>
            </View>
          )}
        </View>
      ) : (
        <LinearGradient
          colors={tones}
          locations={[0, 0.58, 1]}
          start={angle.start}
          end={angle.end}
          style={{ flex: 1 }}
        >
          {/* Soft diagonal sheen for a photographic, non-flat feel */}
          <LinearGradient
            colors={["rgba(255,255,255,0.22)", "rgba(255,255,255,0)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.55, y: 0.45 }}
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
          />
          {/* Corner vignette for depth */}
          <LinearGradient
            colors={["rgba(20,17,15,0)", "rgba(20,17,15,0.16)"]}
            start={{ x: 0.4, y: 0.4 }}
            end={{ x: 1, y: 1 }}
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
          />

          {!compact && (
            <View
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                alignItems: "center",
                justifyContent: "center",
                transform: [{ rotate: `${iconRotation}deg` }],
              }}
              pointerEvents="none"
            >
              <MaterialCommunityIcons name={icon} size={72} color="rgba(20,17,15,0.16)" />
            </View>
          )}

          {!compact && caption && (
            <View
              style={{ position: "absolute", left: 10, bottom: 10 }}
              className="bg-ink/70 px-2.5 py-1"
            >
              <Text className="font-sans-medium text-paper text-[10px] uppercase tracking-wide">
                {caption}
              </Text>
            </View>
          )}

          {!compact && (
            <View
              style={{ position: "absolute", right: 10, top: 10, width: 8, height: 8, borderRadius: 4 }}
              className="border border-paper/70"
            >
              <View style={{ flex: 1, borderRadius: 4, backgroundColor: accent }} />
            </View>
          )}
        </LinearGradient>
      )}
    </View>
  );
}
