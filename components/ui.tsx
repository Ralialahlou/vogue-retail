import type { ReactNode } from "react";
import { View, Text, TextInput, Pressable, ViewProps, TextProps, TextInputProps } from "react-native";

export function Container({ className = "", ...props }: ViewProps & { className?: string }) {
  return (
    <View className={`w-full max-w-[1200px] self-center px-5 md:px-10 ${className}`} {...props} />
  );
}

export function Eyebrow({
  children,
  className = "",
  ...props
}: TextProps & { className?: string }) {
  return (
    <Text
      className={`font-sans-medium text-stone uppercase text-[11px] tracking-widest2 ${className}`}
      {...props}
    >
      {children}
    </Text>
  );
}

export function Rule({ className = "" }: { className?: string }) {
  return <View className={`h-px bg-line w-full ${className}`} />;
}

/**
 * React Native's <Text> renders as a plain <div> on web with no heading
 * semantics. react-native-web maps `role="heading"` + `aria-level` to a real
 * <h1>-<h6> tag (see propsToAccessibilityComponent) — use this for the one
 * H1 per page instead of a plain Text, so crawlers and screen readers see
 * real heading structure.
 */
export function Heading({
  level,
  children,
  className = "",
  ...props
}: TextProps & { level: 1 | 2 | 3 | 4 | 5 | 6; className?: string }) {
  return (
    <Text role="heading" aria-level={level} className={className} {...props}>
      {children}
    </Text>
  );
}

interface FormFieldProps extends TextInputProps {
  label: string;
  required?: boolean;
  error?: string;
  containerClassName?: string;
}

export function FormField({
  label,
  required,
  error,
  containerClassName = "",
  ...props
}: FormFieldProps) {
  return (
    <View className={`gap-2 ${containerClassName}`}>
      <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
        {label}
        {required ? " *" : ""}
      </Text>
      <TextInput
        placeholderTextColor="#8A8378"
        className={`border px-3.5 font-sans text-[14px] text-ink ${
          error ? "border-brick" : "border-line"
        }`}
        style={{ height: 46 }}
        {...props}
      />
      {error ? <Text className="font-sans text-[12px] text-brick">{error}</Text> : null}
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
  className = "",
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      className={`h-14 items-center justify-center ${disabled ? "bg-stonelight" : "bg-ink"} ${className}`}
    >
      <Text className="font-sans-medium text-[13px] uppercase tracking-wide text-paper">
        {label}
      </Text>
    </Pressable>
  );
}

export function SecondaryButton({
  label,
  onPress,
  className = "",
}: {
  label: string;
  onPress: () => void;
  className?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className={`h-12 items-center justify-center border border-ink ${className}`}
    >
      <Text className="font-sans-medium text-[12px] uppercase tracking-wide text-ink">
        {label}
      </Text>
    </Pressable>
  );
}

/** Keeps text readable by crawlers/screen readers without showing it — e.g. a
 * text H1 backing a page whose visible heading is a logo image. */
export function VisuallyHidden({ children }: { children: ReactNode }) {
  return (
    <Text
      style={{
        position: "absolute",
        width: 1,
        height: 1,
        overflow: "hidden",
        opacity: 0,
      }}
    >
      {children}
    </Text>
  );
}
