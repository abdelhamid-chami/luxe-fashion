"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* ─── Line reveal wrapper ─────────────────────────────────────── */
function Reveal({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "106%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.05, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

const MARQUEE_ITEMS = [
  "Printemps–Été 2026",
  "Artisanat Marocain",
  "Femme",
  "Homme",
  "Accessoires",
  "Nouveautés",
  "Promotions",
  "SS 26",
];

/* ══════════════════════════════════════════════════════════════
   DESIGN BRIEF IMPLEMENTED
   ─────────────────────────────────────────────────────────────
   Philosophy : "Architectural Silence"
                The white panel frames the image. Luxury is
                what you choose NOT to show.

   Layout     : Hard split. Left 44% editorial panel (ivory),
                Right 56% full-bleed photography. No gradient
                overlay. Image stands alone — unmanipulated.

   Typography : Playfair Display 400 at enormous scale for
                headlines. Outfit 300 for body & nav labels.
                Headline tracking: -0.02em (tight, editorial).
                Label tracking:     0.40em (wide caps).

   Color      : --background #F8F6F2 (warm ivory paper)
                --foreground #0D0D0B (warm near-black)
                --accent     #8B6F47 (tobacco oak)

   CTA        : Text-only with animated underline dissolve.
                NO filled pill buttons in the hero.
   ══════════════════════════════════════════════════════════════ */

export default function HeroSection() {
  return (
    <>
      {/* ── FULL-BLEED HERO ─────────────────────────────── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: "100svh", minHeight: "640px" }}
      >
        {/* ── BACKGROUND: full-bleed photography with Ken Burns ── */}
        <motion.div
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero-moroccan.png"
            alt="LUXE — Collection Printemps Été 2026"
            fill
            priority
            className="object-cover"
            style={{ objectPosition: "center 15%" }}
            sizes="100vw"
          />
        </motion.div>

        {/* ── GRADIENT OVERLAY ──
            Strong left for text legibility, fades out toward right
            so the full image detail shows through on the far side. */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to right, rgba(13,13,11,0.80) 0%, rgba(13,13,11,0.55) 42%, rgba(13,13,11,0.10) 72%, rgba(13,13,11,0.04) 100%)",
          }}
        />

        {/* ── CONTENT PANEL ── */}
        <div
          className="relative z-20 flex flex-col justify-between h-full"
          style={{ padding: "clamp(2.5rem, 4vh, 4rem) clamp(2rem, 5vw, 5rem)" }}
        >
          {/* ── TOP meta row ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="flex items-center gap-3"
          >
            <div style={{ width: 20, height: 1, background: "#C9A97A" }} />
            <span className="label-caps" style={{ color: "#C9A97A", fontSize: "8.5px" }}>
              Maison Luxe
            </span>
            <span className="label-caps" style={{ color: "rgba(255,255,255,0.35)", fontSize: "8.5px", marginLeft: "1.5rem" }}>
              SS&thinsp;26 · 01
            </span>
          </motion.div>

          {/* ── CENTER: headline + copy + CTA ── */}
          <div style={{ maxWidth: "clamp(320px, 44vw, 600px)" }}>
            {/* ── Headline — 3 stacked lines ── */}
            <div style={{ marginBottom: "clamp(1.5rem, 3vh, 2.5rem)" }}>

              {/* Line 1: full intensity */}
              <Reveal delay={0.5}>
                <h1
                  className="display-xl"
                  style={{
                    fontSize: "clamp(52px, 6vw, 100px)",
                    color: "#F8F6F2",
                  }}
                >
                  L'Élégance
                </h1>
              </Reveal>

              {/* Line 2: ghost — the "pause" of the composition */}
              <Reveal delay={0.65}>
                <h1
                  className="display-xl"
                  style={{
                    fontSize: "clamp(52px, 6vw, 100px)",
                    color: "#F8F6F2",
                    opacity: 0.28,
                  }}
                >
                  est un
                </h1>
              </Reveal>

              {/* Line 3: warm gold italic — punctuation mark */}
              <Reveal delay={0.8}>
                <h1
                  className="display-xl"
                  style={{
                    fontSize: "clamp(52px, 6vw, 100px)",
                    color: "#C9A97A",
                    fontStyle: "italic",
                  }}
                >
                  Art.
                </h1>
              </Reveal>
            </div>

            {/* ── Thin rule ── */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.0, duration: 0.8, ease: "easeOut" }}
              style={{
                height: 1,
                background: "rgba(255,255,255,0.18)",
                transformOrigin: "left",
                marginBottom: "clamp(1.5rem, 2.5vh, 2rem)",
              }}
            />

            {/* ── Sub-copy ── */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.7 }}
              style={{
                fontFamily: "var(--font-primary)",
                fontWeight: 300,
                fontSize: "13px",
                lineHeight: 1.85,
                color: "rgba(248,246,242,0.60)",
                maxWidth: "30ch",
                marginBottom: "clamp(1.5rem, 3vh, 2.5rem)",
              }}
            >
              Des silhouettes nées du silence — matières nobles, coupes architecturales, savoir-faire artisanal.
            </motion.p>

            {/* ── CTA ── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.25, duration: 0.7 }}
              className="flex items-center gap-10"
            >
              <Link href="/nouveautes" className="link-cta group" style={{ color: "#F8F6F2" }}>
                Explorer la collection
                <ArrowRight
                  size={12}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </Link>
              <Link
                href="/promotions"
                className="label-caps transition-colors duration-200"
                style={{ color: "rgba(248,246,242,0.40)", fontSize: "9px" }}
              >
                Promotions
              </Link>
            </motion.div>
          </div>

          {/* ── BOTTOM: stat row ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.45, duration: 0.8 }}
            className="flex items-center gap-10"
          >
            {[
              ["127", "Pièces"],
              ["4", "Collections"],
              ["12", "Années"],
            ].map(([n, l]) => (
              <div key={l}>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontWeight: 400,
                    fontSize: "clamp(18px, 2vw, 26px)",
                    lineHeight: 1,
                    color: "#F8F6F2",
                  }}
                >
                  {n}
                </p>
                <p className="label-caps" style={{ color: "rgba(248,246,242,0.40)", fontSize: "8px", marginTop: "5px" }}>
                  {l}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Season badge — top right, now on glass dark */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="absolute top-8 right-8 z-20"
          style={{
            padding: "8px 16px",
            background: "rgba(13,13,11,0.55)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <span className="label-caps" style={{ color: "rgba(248,246,242,0.75)", fontSize: "8px" }}>
            Printemps–Été 2026
          </span>
        </motion.div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div
        className="overflow-hidden border-y"
        style={{
          borderColor: "var(--border)",
          background: "var(--background-secondary)",
          paddingBlock: "10px",
        }}
      >
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-8 px-8">
              <span
                className="label-caps whitespace-nowrap"
                style={{ color: "var(--foreground-muted)", fontSize: "8.5px" }}
              >
                {item}
              </span>
              <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#7C1D2E", flexShrink: 0 }} />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
