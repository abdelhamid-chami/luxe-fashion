"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Send } from "lucide-react";

export default function NewsletterSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section
      ref={sectionRef}
      id="newsletter-section"
      className="relative py-28 md:py-36 px-6 md:px-12 lg:px-24 overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 50px,
            var(--foreground) 50px,
            var(--foreground) 51px
          ),
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent 50px,
            var(--foreground) 50px,
            var(--foreground) 51px
          )`,
        }}
      />

      <div className="relative max-w-[800px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-[1px]" style={{ background: "var(--primary)" }} />
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.3em]"
              style={{ color: "var(--primary)" }}
            >
              Newsletter
            </span>
            <div className="w-12 h-[1px]" style={{ background: "var(--primary)" }} />
          </div>

          <h2
            className="text-3xl md:text-5xl font-light mb-5"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Restez <span className="text-gradient-gold">Inspirée</span>
          </h2>

          <p
            className="text-sm md:text-base mb-10 max-w-md mx-auto leading-relaxed"
            style={{ color: "var(--foreground-muted)" }}
          >
            Inscrivez-vous pour recevoir en avant-première nos nouvelles
            collections, offres exclusives et inspirations mode.
          </p>

          {!subscribed ? (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse email"
                required
                className="flex-1 px-5 py-4 text-sm bg-transparent outline-none transition-all focus:border-[var(--primary)] placeholder:text-[var(--foreground-muted)]"
                style={{
                  border: "1px solid var(--border-light)",
                  color: "var(--foreground)",
                }}
              />
              <button
                type="submit"
                className="btn-primary whitespace-nowrap justify-center"
              >
                <span>S'inscrire</span>
                <Send size={14} />
              </button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 text-center"
              style={{
                border: "1px solid var(--primary)",
                background: "rgba(201, 169, 110, 0.05)",
              }}
            >
              <p
                className="text-sm font-medium tracking-wide"
                style={{ color: "var(--primary)" }}
              >
                ✨ Merci ! Vous recevrez bientôt nos inspirations.
              </p>
            </motion.div>
          )}

          <p
            className="text-[10px] mt-5 uppercase tracking-wider"
            style={{ color: "var(--foreground-muted)" }}
          >
            -20% sur votre première commande en vous inscrivant
          </p>
        </motion.div>
      </div>
    </section>
  );
}
