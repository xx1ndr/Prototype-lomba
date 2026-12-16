import { CustomizationConfig, defaultCustomization } from "@/data/customization";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
  color?: string;
  note?: string;
  kind: "product" | "custom";
  config?: CustomizationConfig;
};

export type OrderDraft = {
  items: CartItem[];
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    note: string;
  };
};

const CART_KEY = "langitan-cart";
const CONFIG_KEY = "langitan-custom-config";
const RESULT_KEY = "langitan-custom-result";
const ORDER_KEY = "langitan-last-order";

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  return safeParse<CartItem[]>(localStorage.getItem(CART_KEY), []);
}

export function saveCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("cart-updated"));
}

export function addToCart(item: CartItem) {
  const cart = getCart();
  const existing = cart.find((c) => c.id === item.id && c.size === item.size && c.color === item.color && c.kind === item.kind);
  if (existing) {
    existing.quantity += item.quantity;
    saveCart([...cart]);
  } else {
    saveCart([...cart, item]);
  }
}

export function clearCart() {
  saveCart([]);
}

export function cartCount(): number {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

export function saveConfig(config: CustomizationConfig) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

export function loadConfig(): CustomizationConfig {
  if (typeof window === "undefined") return defaultCustomization;
  return safeParse<CustomizationConfig>(localStorage.getItem(CONFIG_KEY), defaultCustomization);
}

export type GeneratedResult = {
  id: string;
  createdAt: string;
  config: CustomizationConfig;
  previewTitle: string;
  previewNote: string;
};

export function saveResult(result: GeneratedResult) {
  if (typeof window === "undefined") return;
  localStorage.setItem(RESULT_KEY, JSON.stringify(result));
}

export function loadResult(): GeneratedResult | null {
  if (typeof window === "undefined") return null;
  return safeParse<GeneratedResult | null>(localStorage.getItem(RESULT_KEY), null);
}

export function saveOrder(order: OrderDraft & { id: string; createdAt: string; total: number }) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ORDER_KEY, JSON.stringify(order));
}

export function loadLastOrder() {
  if (typeof window === "undefined") return null;
  return safeParse<any>(localStorage.getItem(ORDER_KEY), null);
}
