"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/contexts/CartContext";
import { resolveColor } from "@/lib/data";
import { useState } from "react";
import CheckoutDrawer from "./CheckoutDrawer";

export default function CartDrawer() {
  const { items, count, total, isOpen, close, removeItem, addItem } = useCart();
  const [checkoutProduct, setCheckoutProduct] = useState<any>(null);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              className="fixed inset-0 z-[100]"
              style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 h-full z-[101] flex flex-col"
              style={{
                width: "min(440px, 100vw)",
                background: "var(--background-secondary)",
                borderLeft: "1px solid var(--border)",
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b shrink-0" style={{ borderColor: "var(--border)" }}>
                <div className="flex items-center gap-3">
                  <ShoppingBag size={17} style={{ color: "var(--primary)" }} />
                  <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                    Panier
                    {count > 0 && (
                      <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full" style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}>
                        {count}
                      </span>
                    )}
                  </h2>
                </div>
                <button onClick={close} className="p-1.5 hover:opacity-60 transition-opacity">
                  <X size={18} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20 gap-4">
                    <ShoppingBag size={36} className="opacity-20" />
                    <p className="text-sm" style={{ color: "var(--foreground-muted)" }}>Votre panier est vide</p>
                  </div>
                ) : (
                  <AnimatePresence>
                    {items.map(item => (
                      <motion.div
                        key={`${item.product.id}-${item.color}-${item.size}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex gap-4 pb-4 border-b"
                        style={{ borderColor: "var(--border)" }}
                      >
                        {/* Image */}
                        <div className="relative w-20 h-24 shrink-0 overflow-hidden" style={{ background: "var(--background-elevated)" }}>
                          <Image src={item.product.image} alt={item.product.name} fill className="object-cover" sizes="80px" />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium truncate">{item.product.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span
                              className="w-3 h-3 rounded-full border border-white/10"
                              style={{ background: resolveColor(item.color) }}
                            />
                            <span className="text-[11px]" style={{ color: "var(--foreground-muted)" }}>
                              {item.color} · {item.size}
                            </span>
                          </div>
                          <p className="text-sm font-medium mt-2" style={{ color: "var(--primary)" }}>
                            {item.product.price} DH
                          </p>

                          {/* Qty controls */}
                          <div className="flex items-center gap-3 mt-3">
                            <button
                              onClick={() => item.quantity > 1
                                ? addItem(item.product, item.color, item.size)
                                : removeItem(item.product.id, item.color, item.size)
                              }
                              className="w-6 h-6 flex items-center justify-center border hover:border-[var(--primary)] transition-colors"
                              style={{ borderColor: "var(--border)" }}
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-sm tabular-nums w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => addItem(item.product, item.color, item.size)}
                              className="w-6 h-6 flex items-center justify-center border hover:border-[var(--primary)] transition-colors"
                              style={{ borderColor: "var(--border)" }}
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.product.id, item.color, item.size)}
                          className="self-start p-1 hover:text-[var(--destructive)] transition-colors"
                          style={{ color: "var(--foreground-muted)" }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="px-6 py-5 border-t shrink-0 space-y-4" style={{ borderColor: "var(--border)" }}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs uppercase tracking-widest" style={{ color: "var(--foreground-muted)" }}>Total</span>
                    <span className="text-xl font-light" style={{ fontFamily: "var(--font-serif)", color: "var(--primary)" }}>
                      {total.toLocaleString("fr-FR")} DH
                    </span>
                  </div>
                  <p className="text-[10px] text-center" style={{ color: "var(--foreground-muted)" }}>
                    Paiement à la livraison · Livraison offerte dès 500 DH
                  </p>
                  <button
                    onClick={() => {
                      // Use first item as the "product" for checkout drawer
                      setCheckoutProduct(items[0].product);
                      close();
                    }}
                    className="w-full btn-primary justify-center py-4"
                  >
                    Commander <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout drawer triggered from cart */}
      {checkoutProduct && (
        <CheckoutDrawer
          isOpen={!!checkoutProduct}
          onClose={() => setCheckoutProduct(null)}
          product={checkoutProduct}
          selectedColor={items.find(i => i.product.id === checkoutProduct.id)?.color ?? ""}
          selectedSize={items.find(i => i.product.id === checkoutProduct.id)?.size ?? "M"}
        />
      )}
    </>
  );
}
