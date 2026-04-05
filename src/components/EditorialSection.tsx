"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Quote } from "lucide-react";

export default function EditorialSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="editorial-section"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/collection-summer.png"
                alt="Notre Philosophie - LUXE"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Golden frame accent */}
              <div
                className="absolute top-6 left-6 right-6 bottom-6 pointer-events-none"
                style={{
                  border: "1px solid rgba(201, 169, 110, 0.2)",
                }}
              />
            </div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute -bottom-6 -right-4 md:right-8 glass-card p-6 md:p-8"
            >
              <div className="flex gap-8">
                <div className="text-center">
                  <p
                    className="text-2xl md:text-3xl font-light"
                    style={{ fontFamily: "var(--font-serif)", color: "var(--primary)" }}
                  >
                    12+
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.15em] mt-1" style={{ color: "var(--foreground-muted)" }}>
                    Années
                  </p>
                </div>
                <div className="w-[1px]" style={{ background: "var(--border-light)" }} />
                <div className="text-center">
                  <p
                    className="text-2xl md:text-3xl font-light"
                    style={{ fontFamily: "var(--font-serif)", color: "var(--primary)" }}
                  >
                    5K+
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.15em] mt-1" style={{ color: "var(--foreground-muted)" }}>
                    Clientes
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px]" style={{ background: "var(--primary)" }} />
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.3em]"
                style={{ color: "var(--primary)" }}
              >
                Notre Maison
              </span>
            </div>

            <h2
              className="text-3xl md:text-5xl font-light leading-tight mb-8"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              L'Art de
              <br />
              l'Élégance <span className="text-gradient-gold">Marocaine</span>
            </h2>

            {/* Quote */}
            <div className="relative mb-8 pl-6" style={{ borderLeft: "2px solid var(--primary)" }}>
              <Quote
                size={18}
                className="absolute -top-1 -left-3 p-0.5"
                style={{
                  color: "var(--primary)",
                  background: "var(--background)",
                }}
              />
              <p
                className="text-base md:text-lg font-light leading-relaxed italic"
                style={{
                  fontFamily: "var(--font-serif)",
                  color: "var(--foreground)",
                }}
              >
                La mode n'est pas seulement ce que vous portez, c'est la façon
                dont vous vous sentez. Nous créons des pièces qui transforment
                chaque moment en une célébration de votre singularité.
              </p>
            </div>

            <p
              className="text-sm leading-relaxed mb-10"
              style={{ color: "var(--foreground-muted)" }}
            >
              Depuis plus de 12 ans, LUXE incarne l'alliance parfaite entre 
              l'artisanat marocain et les tendances internationales. Chaque 
              pièce est le fruit d'un savoir-faire d'exception, confectionnée 
              avec des matières premières nobles et une attention minutieuse 
              aux finitions.
            </p>

            <a href="/maison" className="btn-primary self-start">
              <span>Découvrir Notre Histoire</span>
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
