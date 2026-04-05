"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Search, X, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";

const NAV_LINKS = [
  { label: "Nouveautés",  href: "/nouveautes" },
  { label: "Femme",       href: "/femme" },
  { label: "Homme",       href: "/homme" },
  { label: "Accessoires", href: "/accessoires" },
  { label: "Promotions",  href: "/promotions" },
];

export default function Navigation() {
  const [isOpen, setIsOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearch] = useState(false);
  const { count: cartCount, open: openCart } = useCart();
  const { count: wishCount, open: openWish } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <header
        id="main-navigation"
        className={`sticky top-0 w-full z-50 transition-all duration-500 ${scrolled ? "glass-nav" : ""}`}
        style={{
          background: scrolled ? undefined : "var(--background)",
          borderBottom: "1px solid var(--border)",
          paddingBlock: scrolled ? "14px" : "18px",
        }}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-14 flex items-center">

          {/* LEFT — desktop nav */}
          <nav className="hidden lg:flex items-center gap-9 flex-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="label-caps transition-colors duration-200 hover:text-[var(--accent)]"
                style={{ color: "var(--foreground-muted)", fontSize: "9px" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* MOBILE — hamburger */}
          <button
            className="lg:hidden flex-1 flex items-center"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            <div className="flex flex-col gap-[5px]">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-[1px]"
                style={{ background: "var(--foreground)" }}
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-[1px]"
                style={{ background: "var(--foreground)" }}
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-[1px]"
                style={{ background: "var(--foreground)" }}
              />
            </div>
          </button>

          {/* CENTER — Logo */}
          <div className="flex-1 flex justify-center">
            <Link href="/">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(18px, 2vw, 24px)",
                  fontWeight: 400,
                  letterSpacing: "0.5em",
                  color: "var(--foreground)",
                  display: "block",
                }}
              >
                LUXE
              </motion.span>
            </Link>
          </div>

          {/* RIGHT — actions */}
          <div className="flex-1 flex items-center justify-end gap-6">
            <button
              onClick={() => setSearch(!searchOpen)}
              className="transition-opacity hover:opacity-50"
              aria-label="Rechercher"
            >
              <Search size={16} strokeWidth={1.2} />
            </button>

            <button
              onClick={openWish}
              className="hidden md:flex items-center relative transition-opacity hover:opacity-50"
              aria-label="Favoris"
            >
              <Heart size={16} strokeWidth={1.2} />
              {wishCount > 0 && (
                <span
                  className="absolute -top-2 -right-2 w-4 h-4 flex items-center justify-center text-[8px] font-semibold"
                  style={{ background: "var(--accent)", color: "var(--accent-foreground)", borderRadius: "50%" }}
                >
                  {wishCount}
                </span>
              )}
            </button>

            <button
              onClick={openCart}
              className="relative transition-opacity hover:opacity-50"
              aria-label="Panier"
            >
              <ShoppingBag size={16} strokeWidth={1.2} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-2 -right-2 w-4 h-4 flex items-center justify-center text-[8px] font-semibold"
                  style={{ background: "var(--accent)", color: "var(--accent-foreground)", borderRadius: "50%" }}
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search drawer */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t"
              style={{ borderColor: "var(--border)", background: "var(--background)" }}
            >
              <div className="max-w-[1600px] mx-auto px-6 md:px-14 py-5 flex items-center gap-5">
                <Search size={13} strokeWidth={1.2} style={{ color: "var(--foreground-muted)" }} />
                <input
                  type="text"
                  placeholder="Rechercher une pièce, une collection..."
                  autoFocus
                  className="flex-1 bg-transparent outline-none font-light tracking-wide"
                  style={{ color: "var(--foreground)", fontSize: "13px" }}
                />
                <button onClick={() => setSearch(false)} className="transition-opacity hover:opacity-50">
                  <X size={14} strokeWidth={1.2} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col"
            style={{ background: "var(--background)" }}
          >
            <div className="flex-1 flex flex-col justify-center px-10 pt-20 gap-0">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-6"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(28px, 6vw, 40px)",
                      fontWeight: 400,
                      letterSpacing: "-0.01em",
                      color: "var(--foreground)",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex gap-8 mt-10"
              >
                <button onClick={() => { openWish(); setIsOpen(false); }} className="label-caps" style={{ color: "var(--foreground-muted)" }}>
                  Favoris {wishCount > 0 && `(${wishCount})`}
                </button>
                <button onClick={() => { openCart(); setIsOpen(false); }} className="label-caps" style={{ color: "var(--foreground-muted)" }}>
                  Panier {cartCount > 0 && `(${cartCount})`}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
