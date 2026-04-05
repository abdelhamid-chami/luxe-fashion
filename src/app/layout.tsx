import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { CartProvider } from "@/contexts/CartContext";
import { WishlistProvider } from "@/contexts/WishlistContext";
import CartDrawer from "@/components/CartDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-primary",
});

export const metadata: Metadata = {
  title: "LUXE — Haute Couture & Prêt-à-Porter",
  description: "Découvrez l'univers LUXE. Collections exclusives de prêt-à-porter et haute couture.",
  keywords: ["luxe", "mode", "fashion", "haute couture", "prêt-à-porter", "boutique"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${playfair.variable} ${outfit.variable}`}>
      <body className="page-transition">
        <CartProvider>
          <WishlistProvider>
            <SmoothScrollProvider>
              <AnnouncementBar />
              <Navigation />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
              <CartDrawer />
              <WishlistDrawer />
            </SmoothScrollProvider>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
