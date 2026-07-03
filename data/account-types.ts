export interface Profile {
  fullName: string;
  email: string;
  phone?: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  isDefault: boolean;
}

export type PaymentMethod = "card" | "cod";

export interface OrderItem {
  productId: string;
  color: string;
  size: string;
  quantity: number;
  price: number;
}

export interface Review {
  rating: number;
  comment: string;
  createdAt: string;
}

export type ReturnStatus = "requested";

export interface ReturnRequest {
  reason: string;
  comment?: string;
  status: ReturnStatus;
  createdAt: string;
}

export type OrderStatusStep = "processing" | "shipped" | "delivered";

export const ORDER_STATUS_STEPS: { key: OrderStatusStep; label: string }[] = [
  { key: "processing", label: "En préparation" },
  { key: "shipped", label: "Expédiée" },
  { key: "delivered", label: "Livrée" },
];

export const RETURN_REASONS = [
  "Taille inadaptée",
  "Article défectueux",
  "Ne correspond pas à la description",
  "Changement d'avis",
  "Autre",
];

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  address: Address;
  paymentMethod: PaymentMethod;
  giftWrap: boolean;
  giftMessage?: string;
  subtotal: number;
  reviews: Record<string, Review>;
  returns: Record<string, ReturnRequest>;
}

/** Simulates delivery progress from elapsed time since the order was placed —
 * there's no fulfillment backend, so this is the only way the tracker moves. */
export function deriveOrderStatus(order: Order): OrderStatusStep {
  const elapsedMs = Date.now() - new Date(order.createdAt).getTime();
  const minutes = elapsedMs / 60000;
  if (minutes >= 10) return "delivered";
  if (minutes >= 2) return "shipped";
  return "processing";
}

export function orderItemKey(productId: string) {
  return productId;
}
