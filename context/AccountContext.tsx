import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { loadJSON, saveJSON } from "../lib/storage";
import { generateId } from "../lib/id";
import {
  Profile,
  Address,
  Order,
  OrderItem,
  PaymentMethod,
  Review,
  ReturnRequest,
} from "../data/account-types";

const PROFILE_KEY = "vogue-retail:profile";
const ADDRESSES_KEY = "vogue-retail:addresses";
const ORDERS_KEY = "vogue-retail:orders";

interface PlaceOrderInput {
  items: OrderItem[];
  address: Address;
  paymentMethod: PaymentMethod;
  giftWrap: boolean;
  giftMessage?: string;
  subtotal: number;
}

interface AccountContextValue {
  profile: Profile | null;
  isLoggedIn: boolean;
  createAccount: (profile: Profile) => void;
  updateProfile: (patch: Partial<Profile>) => void;
  logout: () => void;

  addresses: Address[];
  addAddress: (address: Omit<Address, "id" | "isDefault">) => Address;
  updateAddress: (id: string, patch: Partial<Omit<Address, "id">>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  orders: Order[];
  placeOrder: (input: PlaceOrderInput) => Order;
  addReview: (orderId: string, productId: string, review: Omit<Review, "createdAt">) => void;
  requestReturn: (
    orderId: string,
    productId: string,
    request: Omit<ReturnRequest, "status" | "createdAt">
  ) => void;
}

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    Promise.all([
      loadJSON<Profile | null>(PROFILE_KEY, null),
      loadJSON<Address[]>(ADDRESSES_KEY, []),
      loadJSON<Order[]>(ORDERS_KEY, []),
    ]).then(([p, a, o]) => {
      setProfile(p);
      setAddresses(a);
      setOrders(o);
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveJSON(PROFILE_KEY, profile);
  }, [profile, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveJSON(ADDRESSES_KEY, addresses);
  }, [addresses, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveJSON(ORDERS_KEY, orders);
  }, [orders, hydrated]);

  const createAccount = (next: Profile) => setProfile(next);
  const updateProfile = (patch: Partial<Profile>) =>
    setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
  const logout = () => setProfile(null);

  const addAddress: AccountContextValue["addAddress"] = (address) => {
    const created: Address = {
      ...address,
      id: generateId("addr"),
      isDefault: addresses.length === 0,
    };
    setAddresses((prev) => [...prev, created]);
    return created;
  };

  const updateAddress: AccountContextValue["updateAddress"] = (id, patch) => {
    setAddresses((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => {
      const next = prev.filter((a) => a.id !== id);
      if (next.length && !next.some((a) => a.isDefault)) {
        next[0] = { ...next[0], isDefault: true };
      }
      return next;
    });
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const placeOrder: AccountContextValue["placeOrder"] = (input) => {
    const order: Order = {
      id: generateId("order"),
      createdAt: new Date().toISOString(),
      items: input.items,
      address: input.address,
      paymentMethod: input.paymentMethod,
      giftWrap: input.giftWrap,
      giftMessage: input.giftMessage,
      subtotal: input.subtotal,
      reviews: {},
      returns: {},
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  };

  const addReview: AccountContextValue["addReview"] = (orderId, productId, review) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              reviews: {
                ...o.reviews,
                [productId]: { ...review, createdAt: new Date().toISOString() },
              },
            }
          : o
      )
    );
  };

  const requestReturn: AccountContextValue["requestReturn"] = (orderId, productId, request) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              returns: {
                ...o.returns,
                [productId]: {
                  ...request,
                  status: "requested",
                  createdAt: new Date().toISOString(),
                },
              },
            }
          : o
      )
    );
  };

  const value: AccountContextValue = {
    profile,
    isLoggedIn: profile !== null,
    createAccount,
    updateProfile,
    logout,
    addresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    orders,
    placeOrder,
    addReview,
    requestReturn,
  };

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export function useAccount(): AccountContextValue {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error("useAccount must be used within AccountProvider");
  return ctx;
}
