import { Slot } from "expo-router";
import { brands } from "../../../data/brands";

export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.slug }));
}

export default function BrandLayout() {
  return <Slot />;
}
