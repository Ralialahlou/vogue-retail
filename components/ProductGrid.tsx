import { View } from "react-native";
import { Product } from "../data/products";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <View className="flex-row flex-wrap -mx-3">
      {products.map((product) => (
        <View key={product.id} className="w-1/2 md:w-1/4 px-3 mb-10">
          <ProductCard product={product} />
        </View>
      ))}
    </View>
  );
}
