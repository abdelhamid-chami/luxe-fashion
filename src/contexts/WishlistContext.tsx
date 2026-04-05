"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Product } from "@/lib/data";

interface WishlistContextValue {
  items: Product[];
  count: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: (product: Product) => void;
  has: (productId: number) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const toggle = useCallback((product: Product) => {
    setItems(prev =>
      prev.find(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    );
  }, []);

  const has = useCallback((id: number) => items.some(p => p.id === id), [items]);

  return (
    <WishlistContext.Provider value={{
      items,
      count: items.length,
      isOpen,
      open:  () => setIsOpen(true),
      close: () => setIsOpen(false),
      toggle,
      has,
    }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
}
