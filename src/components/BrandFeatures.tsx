"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Truck, Shield, Undo2, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Livraison Express",
    description: "Livraison offerte dès 500 DH. Expédition sous 24–48h dans tout le Maroc.",
    detail: "Suivi en temps réel",
  },
  {
    icon: Shield,
    title: "Authenticité Garantie",
    description: "Chaque pièce est certifiée authentique et provient de nos ateliers partenaires.",
    detail: "Certificat inclus",
  },
  {
    icon: Undo2,
    title: "Retours Gratuits",
    description: "30 jours pour changer d'avis. Retour et échange offerts sur toutes les commandes.",
    detail: "Sans condition",
  },
  {
    icon: Headphones,
    title: "Service Premium",
    description: "Nos conseillers vous accompagnent. Assistance WhatsApp 7j/7.",
    detail: "Réponse < 2h",
  },
];

export default function BrandFeatures() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 px-6 md:px-12 lg:px-24"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-[1600px] mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-14"
        >
          <div className="w-8 h-[1px]" style={{ background: "var(--accent)" }} />
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em]" style={{ color: "var(--accent)" }}>
            Nos Engagements
          </span>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l" style={{ borderColor: "var(--border)" }}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group p-8 md:p-10 border-r border-b transition-colors duration-400"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--background)",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--background-secondary)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--background)"; }}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 flex items-center justify-center mb-8 transition-all duration-400 group-hover:scale-110"
                  style={{
                    background: "var(--background-elevated)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <Icon
                    size={18}
                    strokeWidth={1.3}
                    style={{ color: "var(--accent)" }}
                  />
                </div>

                {/* Title */}
                <h3
                  className="text-[13px] font-semibold uppercase tracking-[0.15em] mb-3"
                  style={{ color: "var(--foreground)" }}
                >
                  {feature.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed mb-5 font-light"
                  style={{ color: "var(--foreground-muted)" }}
                >
                  {feature.description}
                </p>

                {/* Detail tag */}
                <span
                  className="inline-block text-[10px] font-medium uppercase tracking-[0.2em] px-3 py-1"
                  style={{
                    background: "var(--background-elevated)",
                    color: "var(--accent)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {feature.detail}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
