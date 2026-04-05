"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/contexts/CartContext";

export default function WishlistDrawer() {
  const { items, count, isOpen, close, toggle } = useWishlist();
  const { addItem } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[100]"
            style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="fixed top-0 right-0 h-full z-[101] flex flex-col"
            style={{ width: "min(400px, 100vw)", background: "var(--background-secondary)", borderLeft: "1px solid var(--border)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b shrink-0" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center gap-3">
                <Heart size={17} style={{ color: "var(--primary)" }} />
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Favoris
                  {count > 0 && (
                    <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full" style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}>{count}</span>
                  )}
                </h2>
              </div>
              <button onClick={close} className="p-1.5 hover:opacity-60 transition-opacity"><X size={18} /></button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 gap-4">
                  <Heart size={36} className="opacity-20" />
                  <p className="text-sm" style={{ color: "var(--foreground-muted)" }}>Aucun favori pour le moment</p>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map(product => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex gap-4 pb-4 border-b"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <Link href={`/product/${product.id}`} onClick={close} className="relative w-20 h-24 shrink-0 overflow-hidden" style={{ background: "var(--background-elevated)" }}>
                        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="80px" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/product/${product.id}`} onClick={close}>
                          <h3 className="text-sm font-medium truncate hover:text-[var(--primary)] transition-colors">{product.name}</h3>
                        </Link>
                        <p className="text-[11px] mt-0.5" style={{ color: "var(--foreground-muted)" }}>{product.subtitle}</p>
                        <p className="text-sm font-medium mt-2" style={{ color: "var(--primary)" }}>{product.price} DH</p>
                        <button
                          onClick={() => { addItem(product, product.colors[0] ?? "Noir", "M"); close(); }}
                          className="flex items-center gap-1.5 mt-3 text-[10px] uppercase tracking-widest hover:text-[var(--primary)] transition-colors"
                          style={{ color: "var(--foreground-muted)" }}
                        >
                          <ShoppingBag size={11} /> Ajouter au panier
                        </button>
                      </div>
                      <button onClick={() => toggle(product)} className="self-start p-1 hover:text-[var(--destructive)] transition-colors" style={{ color: "var(--foreground-muted)" }}>
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
