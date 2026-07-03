import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { loadJSON, saveJSON } from "../lib/storage";
import { getProduct } from "../data/products";

const STORAGE_KEY = "vogue-retail:cart";

export interface CartLine {
  lineId: string;
  productId: string;
  color: string;
  size: string;
  quantity: number;
}

interface CartData {
  lines: CartLine[];
  giftWrap: boolean;
  giftMessage: string;
}

interface CartContextValue extends CartData {
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string, color: string, size: string, quantity?: number) => void;
  removeLine: (lineId: string) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  setGiftWrap: (enabled: boolean) => void;
  setGiftMessage: (message: string) => void;
  clear: () => void;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function makeLineId(productId: string, color: string, size: string) {
  return `${productId}::${color}::${size}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [giftWrap, setGiftWrapState] = useState(false);
  const [giftMessage, setGiftMessageState] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    loadJSON<CartData>(STORAGE_KEY, { lines: [], giftWrap: false, giftMessage: "" }).then(
      (data) => {
        setLines(data.lines);
        setGiftWrapState(data.giftWrap);
        setGiftMessageState(data.giftMessage);
        setHydrated(true);
      }
    );
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveJSON(STORAGE_KEY, { lines, giftWrap, giftMessage });
  }, [lines, giftWrap, giftMessage, hydrated]);

  const addItem = (productId: string, color: string, size: string, quantity = 1) => {
    const lineId = makeLineId(productId, color, size);
    setLines((prev) => {
      const existing = prev.find((l) => l.lineId === lineId);
      if (existing) {
        return prev.map((l) =>
          l.lineId === lineId ? { ...l, quantity: l.quantity + quantity } : l
        );
      }
      return [...prev, { lineId, productId, color, size, quantity }];
    });
    setIsOpen(true);
  };

  const removeLine = (lineId: string) => {
    setLines((prev) => prev.filter((l) => l.lineId !== lineId));
  };

  const setQuantity = (lineId: string, quantity: number) => {
    if (quantity <= 0) {
      removeLine(lineId);
      return;
    }
    setLines((prev) => prev.map((l) => (l.lineId === lineId ? { ...l, quantity } : l)));
  };

  const clear = () => {
    setLines([]);
    setGiftWrapState(false);
    setGiftMessageState("");
  };

  const { itemCount, subtotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const line of lines) {
      const product = getProduct(line.productId);
      if (!product) continue;
      count += line.quantity;
      total += product.price * line.quantity;
    }
    return { itemCount: count, subtotal: total };
  }, [lines]);

  const value: CartContextValue = {
    lines,
    giftWrap,
    giftMessage,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addItem,
    removeLine,
    setQuantity,
    setGiftWrap: setGiftWrapState,
    setGiftMessage: setGiftMessageState,
    clear,
    itemCount,
    subtotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
