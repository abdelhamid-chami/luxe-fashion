"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ShoppingBag, Heart, Eye } from "lucide-react";
import { Product, resolveColor } from "@/lib/data";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();

  const isLiked = has(product.id);
  const isPromo = product.isOnSale && !!product.oldPrice;
  const promoPercent = product.promoPercentage ?? (product as any).promo_percentage;
  const displayTag = promoPercent > 0 ? `-${promoPercent}%` : product.tag;
  const isPromoTag = isPromo && promoPercent > 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group cursor-pointer"
    >
      <Link href={`/product/${product.id}`} className="block">
        {/* Image container */}
        <div className="relative aspect-[3/4] overflow-hidden mb-4" style={{ background: "var(--background-elevated)" }}>
          <div className="absolute inset-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover image-zoom"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>

          <div className="product-overlay" />

          {/* Promo ribbon */}
          {isPromoTag && (
            <div className="absolute top-0 left-0 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest z-10"
              style={{ background: "var(--destructive)", color: "white" }}>
              −{promoPercent}%
            </div>
          )}

          {/* Regular tag */}
          {displayTag && !isPromoTag && (
            <div
              className="absolute top-4 left-4 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] z-10"
              style={{
                background: displayTag === "Exclusif" || displayTag === "Artisanat" ? "var(--primary)" : "var(--background-secondary)",
                color: displayTag === "Exclusif" || displayTag === "Artisanat" ? "var(--primary-foreground)" : "var(--foreground)",
              }}
            >
              {displayTag}
            </div>
          )}

          {/* Wishlist button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center z-10 transition-colors"
            style={{
              background: isLiked ? "var(--primary)" : "rgba(14,14,14,0.65)",
              backdropFilter: "blur(8px)",
              opacity: isLiked ? 1 : undefined,
            }}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(product); }}
            aria-label={isLiked ? "Retirer des favoris" : "Ajouter aux favoris"}
          >
            <Heart
              size={13}
              strokeWidth={1.5}
              fill={isLiked ? "var(--primary-foreground)" : "none"}
              style={{ color: isLiked ? "var(--primary-foreground)" : "var(--foreground)" }}
            />
          </motion.button>

          {/* Hover actions */}
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <button
              className="flex-1 flex items-center justify-center gap-2 py-2.5 text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors"
              style={{ background: "var(--foreground)", color: "var(--background)" }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addItem(product, product.colors[0] ?? "Noir", "M");
              }}
              aria-label="Ajouter au panier"
            >
              <ShoppingBag size={12} /> Ajouter
            </button>
            <button
              className="w-10 flex items-center justify-center transition-colors hover:opacity-80"
              style={{ background: "rgba(14,14,14,0.7)", backdropFilter: "blur(8px)" }}
              aria-label="Voir le produit"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.location.href = `/product/${product.id}`; }}
            >
              <Eye size={13} strokeWidth={1.5} />
            </button>
          </motion.div>
        </div>

        {/* Info */}
        <div className="space-y-2">
          <div className="flex justify-between items-start">
            <div className="flex-1 min-w-0 pr-3">
              <h3 className="text-sm font-medium tracking-wide transition-colors group-hover:text-[var(--primary)] truncate" style={{ color: "var(--foreground)" }}>
                {product.name}
              </h3>
              <p className="text-[11px] mt-0.5" style={{ color: "var(--foreground-muted)" }}>
                {product.subtitle}
              </p>
            </div>
            <div className="flex flex-col items-end shrink-0">
              {isPromo && product.oldPrice && (
                <span className="text-[11px] line-through opacity-40 block" style={{ color: "var(--foreground-muted)" }}>
                  {product.oldPrice} DH
                </span>
              )}
              <span className="text-sm font-medium tabular-nums block" style={{ color: isPromo ? "var(--destructive)" : "var(--foreground)" }}>
                {product.price} <span className="text-[10px] font-normal">DH</span>
              </span>
            </div>
          </div>

          {/* Color swatches */}
          {product.colors.length > 0 && (
            <div className="flex gap-1.5 pt-0.5">
              {product.colors.map((color, i) => (
                <div
                  key={i}
                  title={color}
                  className="w-2.5 h-2.5 rounded-full border border-white/10 transition-transform hover:scale-125"
                  style={{ background: resolveColor(color) }}
                />
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
