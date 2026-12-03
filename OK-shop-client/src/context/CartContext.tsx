import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../types";
import type { CartItem } from "../utils/cart";
import {
  addToCart,
  calcTotal,
  countItems,
  removeFromCart,
  updateQuantity,
} from "../utils/cart";

export type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  add: (product: Product, quantity?: number) => void;
  changeQuantity: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "shopmini-cart";

function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  // Mỗi khi giỏ hàng đổi, lưu vào localStorage để F5 không bị mất
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value: CartContextValue = {
    items,
    count: countItems(items),
    total: calcTotal(items),
    add: (product, quantity = 1) => {
      if (product.stock === 0 || quantity <= 0) return;
      setItems((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        const currentQty = existing ? existing.quantity : 0;
        const allowedQty = Math.min(quantity, product.stock - currentQty);
        if (allowedQty <= 0) return prev;
        return addToCart(prev, product, allowedQty);
      });
    },
    changeQuantity: (id, quantity) =>
      setItems((prev) => updateQuantity(prev, id, quantity)),
    remove: (id) => setItems((prev) => removeFromCart(prev, id)),
    clear: () => setItems([]),
  };

  // React 19: dùng thẳng <CartContext> làm Provider
  return <CartContext value={value}>{children}</CartContext>;
}
