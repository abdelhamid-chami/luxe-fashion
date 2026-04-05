"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useMemo } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import CategoryFilter, { CategoryKey } from "./CategoryFilter";
import { Product } from "@/lib/data";

const ITEMS_PER_PAGE = 6;

export default function ProductShowcase({ products }: { products: Product[] }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("tout");

  const filtered = useMemo(() => {
    if (activeCategory === "tout") return products;
    return products.filter(p => p.category === activeCategory);
  }, [products, activeCategory]);

  const displayed = filtered.slice(0, ITEMS_PER_PAGE);

  // Build counts per category
  const counts = useMemo(() => {
    const c: Partial<Record<CategoryKey, number>> = { tout: products.length };
    for (const p of products) {
      const cat = p.category as CategoryKey;
      c[cat] = (c[cat] ?? 0) + 1;
    }
    return c;
  }, [products]);

  return (
    <section
      ref={sectionRef}
      id="product-showcase"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[1px]" style={{ background: "var(--primary)" }} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: "var(--primary)" }}>
                Sélection
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light" style={{ fontFamily: "var(--font-serif)" }}>
              Pièces <span className="text-gradient-gold">Signature</span>
            </h2>
          </div>
          <p className="text-sm max-w-sm leading-relaxed" style={{ color: "var(--foreground-muted)" }}>
            Des pièces soigneusement sélectionnées pour leur coupe impeccable
            et leur élégance intemporelle.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CategoryFilter active={activeCategory} onChange={setActiveCategory} counts={counts} />
        </motion.div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {displayed.length > 0 ? (
              displayed.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <p className="text-sm" style={{ color: "var(--foreground-muted)" }}>
                  Aucun produit dans cette catégorie pour le moment.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <Link
            href={activeCategory === "tout" ? "/nouveautes" : `/${activeCategory}`}
            className="btn-secondary inline-flex"
          >
            {activeCategory === "tout"
              ? "Voir toute la collection"
              : `Voir tout — ${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}`}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
