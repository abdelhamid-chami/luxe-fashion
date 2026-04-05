"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sofia El Amrani",
    location: "Casablanca",
    text: "La qualité des pièces est tout simplement exceptionnelle. Le manteau en cachemire est devenu mon indispensable. Le service client est aussi impeccable que les vêtements.",
    rating: 5,
    initials: "SE",
  },
  {
    id: 2,
    name: "Yasmine Berrada",
    location: "Rabat",
    text: "Enfin une boutique qui comprend l'élégance à la marocaine. Les coupes sont parfaites et les tissus d'une douceur incroyable. Je recommande à toutes mes amies.",
    rating: 5,
    initials: "YB",
  },
  {
    id: 3,
    name: "Nadia Ait Benali",
    location: "Marrakech",
    text: "La robe en soie noire est une pure merveille. J'ai reçu tellement de compliments ! La livraison est rapide et le packaging est magnifique.",
    rating: 5,
    initials: "NA",
  },
  {
    id: 4,
    name: "Amira Jaziri",
    location: "Tanger",
    text: "Une expérience d'achat premium du début à la fin. Les conseillers sur WhatsApp sont d'une grande aide pour choisir la bonne taille.",
    rating: 5,
    initials: "AJ",
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleTestimonials = () => {
    // On mobile: show 1, on tablet: show 2, on desktop: show 3
    return testimonials;
  };

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };
  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24"
      style={{ background: "var(--background-secondary)" }}
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[1px]" style={{ background: "var(--primary)" }} />
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.3em]"
                style={{ color: "var(--primary)" }}
              >
                Témoignages
              </span>
            </div>
            <h2
              className="text-3xl md:text-5xl font-light"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Ce que disent <span className="text-gradient-gold">nos clientes</span>
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button
              onClick={prev}
              className="w-11 h-11 flex items-center justify-center border transition-all duration-300 hover:bg-[var(--foreground)] hover:text-[var(--background)]"
              style={{ borderColor: "var(--border-light)" }}
              aria-label="Précédent"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 flex items-center justify-center border transition-all duration-300 hover:bg-[var(--foreground)] hover:text-[var(--background)]"
              style={{ borderColor: "var(--border-light)" }}
              aria-label="Suivant"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2].map((offset) => {
            const index = (currentIndex + offset) % testimonials.length;
            const testimonial = testimonials[index];

            return (
              <motion.div
                key={`${testimonial.id}-${currentIndex}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: offset * 0.1 }}
                className={`group p-8 md:p-10 transition-all duration-500 hover:bg-[var(--background-elevated)] ${
                  offset > 0 ? "hidden md:block" : ""
                } ${offset > 1 ? "md:hidden lg:block" : ""}`}
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                }}
              >
                {/* Quote Icon */}
                <Quote
                  size={24}
                  strokeWidth={1}
                  className="mb-6 transition-colors duration-500 group-hover:text-[var(--primary)]"
                  style={{ color: "var(--border-light)" }}
                />

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      fill="var(--primary)"
                      style={{ color: "var(--primary)" }}
                    />
                  ))}
                </div>

                {/* Text */}
                <p
                  className="text-sm leading-relaxed mb-8 line-clamp-4"
                  style={{
                    color: "var(--foreground-muted)",
                    fontStyle: "italic",
                  }}
                >
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center text-xs font-semibold tracking-wider"
                    style={{
                      background: "var(--primary)",
                      color: "var(--primary-foreground)",
                    }}
                  >
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                      {testimonial.name}
                    </p>
                    <p className="text-[11px]" style={{ color: "var(--foreground-muted)" }}>
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Page Indicator */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                background: i === currentIndex ? "var(--primary)" : "var(--border-light)",
                width: i === currentIndex ? "24px" : "8px",
              }}
              aria-label={`Aller au témoignage ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
