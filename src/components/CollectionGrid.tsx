"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const collections = [
  {
    id: 1,
    title: "Printemps 2026",
    subtitle: "L'aube d'une nouvelle saison",
    image: "/images/collection-editorial.png",
    cta: "Explorer",
    size: "large",
  },
  {
    id: 2,
    title: "Été Doré",
    subtitle: "Lumière & légèreté",
    image: "/images/collection-summer.png",
    cta: "Découvrir",
    size: "small",
  },
  {
    id: 3,
    title: "Accessoires",
    subtitle: "L'art du détail",
    image: "/images/product-bag.png",
    cta: "Voir tout",
    size: "small",
  },
];

export default function CollectionGrid() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="collections-grid"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24"
      style={{ background: "var(--background-secondary)" }}
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px]" style={{ background: "var(--primary)" }} />
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.3em]"
              style={{ color: "var(--primary)" }}
            >
              Collections
            </span>
            <div className="w-8 h-[1px]" style={{ background: "var(--primary)" }} />
          </div>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-light"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Nos <span className="text-gradient-gold">Univers</span>
          </h2>
        </motion.div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Large Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:row-span-2"
          >
            <CollectionCard collection={collections[0]} />
          </motion.div>

          {/* Small Cards */}
          {collections.slice(1).map((collection, i) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 + i * 0.15 }}
            >
              <CollectionCard collection={collection} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionCard({ collection }: { collection: (typeof collections)[0] }) {
  return (
    <a
      href={`/collections/${collection.id}`}
      className="group relative block w-full h-full overflow-hidden cursor-pointer"
      style={{
        minHeight: collection.size === "large" ? "600px" : "290px",
      }}
    >
      {/* Image */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={collection.image}
          alt={collection.title}
          fill
          className="object-cover image-zoom"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            "linear-gradient(to top, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.2) 50%, rgba(10,10,10,0.1) 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background: "rgba(201, 169, 110, 0.08)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-10">
        <span
          className="text-[10px] font-semibold uppercase tracking-[0.3em] mb-2"
          style={{ color: "var(--primary)" }}
        >
          {collection.subtitle}
        </span>
        <h3
          className="text-2xl md:text-3xl font-light mb-4"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {collection.title}
        </h3>
        <div className="flex items-center gap-2 group-hover:gap-4 transition-all duration-500">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--primary)" }}
          >
            {collection.cta}
          </span>
          <ArrowRight
            size={14}
            className="transform group-hover:translate-x-2 transition-transform duration-500"
            style={{ color: "var(--primary)" }}
          />
        </div>
      </div>
    </a>
  );
}
