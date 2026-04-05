"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Product } from "@/lib/data";

export interface CartItem {
  product: Product;
  color: string;
  size: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  addItem: (product: Product, color: string, size: string) => void;
  removeItem: (productId: number, color: string, size: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((product: Product, color: string, size: string) => {
    setItems(prev => {
      const existing = prev.find(
        i => i.product.id === product.id && i.color === color && i.size === size
      );
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id && i.color === color && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, color, size, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((productId: number, color: string, size: string) => {
    setItems(prev => prev.filter(
      i => !(i.product.id === productId && i.color === color && i.size === size)
    ));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => {
    const price = parseFloat(String(i.product.price).replace(/\s/g, "").replace(",", ".")) || 0;
    return s + price * i.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{
      items, count, total, isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      addItem, removeItem, clear,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
