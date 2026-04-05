"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Clock, ShieldCheck, HelpCircle, Package, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import CheckoutDrawer from "@/components/CheckoutDrawer";
import SocialProof from "@/components/SocialProof";

interface ProductDetailContentProps {
  product: any;
}

export default function ProductDetailContent({ product }: ProductDetailContentProps) {
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  // Simulated Gallery
  const images = [product.image, "/images/collection-editorial.png"];
  const availableSizes = ["XS", "S", "M", "L", "XL"];

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="bg-[var(--background)] min-h-screen lg:h-screen lg:overflow-hidden flex flex-col pt-20">
      
      {/* Top Breadcrumb / Back Link */}
      <div className="px-6 py-4 absolute top-24 left-0 z-40 w-full pointer-events-none">
        <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest hover:text-[var(--primary)] transition-colors pointer-events-auto mix-blend-difference pb-1 border-b border-transparent hover:border-current" style={{ color: "var(--foreground)"}}>
          <ArrowLeft size={14} /> Accueil
        </Link>
      </div>

      {/* Split Screen Layout - No Page Scroll on Desktop */}
      <div className="flex flex-col lg:flex-row w-full max-w-[2000px] mx-auto flex-1 overflow-hidden">
        
        {/* LEFT: Image Carousel */}
        <div className="lg:w-[55%] xl:w-[60%] h-[70vh] lg:h-full relative overflow-hidden bg-[var(--background-secondary)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute inset-0"
            >
              <Image 
                src={images[currentImage]} 
                alt={`${product.name} - Vue ${currentImage + 1}`} 
                fill 
                className="object-cover" 
                priority 
              />
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls - Premium Look */}
          <div className="absolute inset-0 flex items-center justify-between px-6 pointer-events-none">
            <button 
              onClick={prevImage} 
              className="w-12 h-12 flex items-center justify-center rounded-full bg-black/10 backdrop-blur-md hover:bg-black/30 transition-all pointer-events-auto border border-white/10"
              aria-label="Image précédente"
            >
              <ChevronLeft size={20} className="text-white" />
            </button>
            <button 
              onClick={nextImage} 
              className="w-12 h-12 flex items-center justify-center rounded-full bg-black/10 backdrop-blur-md hover:bg-black/30 transition-all pointer-events-auto border border-white/10"
              aria-label="Image suivante"
            >
              <ChevronRight size={20} className="text-white" />
            </button>
          </div>

          {/* Indicator Bars - Instagram style */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 flex gap-2 w-48 z-10">
            {images.map((_, i) => (
              <div 
                key={i} 
                className="h-0.5 flex-1 transition-all duration-300" 
                style={{ background: i === currentImage ? "white" : "rgba(255,255,255,0.3)" }}
              />
            ))}
          </div>

          <div className="absolute bottom-10 left-10 flex flex-col gap-1 z-10">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/50">Détail</span>
            <span className="text-2xl font-light text-white opacity-90" style={{ fontFamily: "var(--font-serif)" }}>0{currentImage + 1}</span>
          </div>
        </div>

        {/* RIGHT: Product Details - Internal Scroll only if needed */}
        <div className="lg:w-[45%] xl:w-[40%] px-6 md:px-12 pt-10 pb-20 lg:py-16 overflow-y-auto no-scrollbar">
          <div className="max-w-md mx-auto w-full">
            
            {/* Header Strategy: Urgency & Status */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-[10px] font-bold uppercase tracking-wider"
              style={{ background: "rgba(201, 169, 110, 0.1)", color: "var(--primary)", border: "1px solid rgba(201,169,110,0.2)" }}
            >
              <Package size={12} />
              Stock Limité : Plus que quelques pièces
            </motion.div>

            {/* Title & Category */}
            <div className="mb-4">
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold mb-2 block" style={{ color: "var(--primary)" }}>
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-light leading-[1.1] text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
                {product.name}
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-sm italic mb-6" style={{ color: "var(--foreground-muted)" }}>
              {product.subtitle}
            </p>
            
            <div className="flex items-center gap-4 mb-8 pb-8 border-b" style={{ borderColor: "var(--border-light)" }}>
              <span className="text-3xl font-light tabular-nums" style={{ color: "var(--foreground)"}}>
                {product.price} <span className="text-base">DH</span>
              </span>
              {product.oldPrice && (
                <span className="text-lg tabular-nums line-through opacity-50" style={{ color: "var(--foreground-muted)"}}>
                  {product.oldPrice} DH
                </span>
              )}
            </div>

            {/* Selection: Colors */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: "var(--foreground)" }}>Coleur</span>
                <span className="text-[10px] font-medium opacity-60 uppercase tracking-widest">{selectedColor}</span>
              </div>
              <div className="flex gap-4">
                {product.colors.map((color: string) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className="w-10 h-10 rounded-full border-2 transition-all p-0.5"
                    style={{ 
                      borderColor: selectedColor === color ? "var(--primary)" : "var(--border-light)",
                    }}
                  >
                    <div className="w-full h-full rounded-full border border-black/5" style={{ background: color }}></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selection: Sizes */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: "var(--foreground)" }}>Taille</span>
                <Link href="/tailles" className="text-[10px] uppercase tracking-widest underline decoration-[var(--primary)] underline-offset-4" style={{ color: "var(--foreground-muted)" }}>Guide des tailles</Link>
              </div>
              <div className="grid grid-cols-5 gap-2">
                 {availableSizes.map(size => (
                   <button
                     key={size}
                     onClick={() => setSelectedSize(size)}
                     className="py-4 text-xs font-semibold tracking-wider transition-all border"
                     style={{
                       borderColor: selectedSize === size ? "var(--primary)" : "var(--border-light)",
                       background: selectedSize === size ? "var(--primary)" : "transparent",
                       color: selectedSize === size ? "var(--primary-foreground)" : "var(--foreground)"
                     }}
                   >
                     {size}
                   </button>
                 ))}
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col gap-4 mb-10">
              <button 
                onClick={() => setIsDrawerOpen(true)}
                className="btn-primary w-full py-5 text-xs tracking-[0.2em] shadow-xl hover:shadow-[var(--primary)]/20"
              >
                ACHETER MAINTENANT (Paiement à la livraison)
              </button>
              
              <a 
                href={`https://wa.me/212600000000?text=Bonjour, je souhaite commander : ${product.name} (${selectedColor}, Taille ${selectedSize})`} 
                target="_blank" 
                className="btn-secondary w-full py-5 text-xs tracking-[0.2em] flex items-center justify-center gap-3 border-[var(--border)]"
                style={{ color: "var(--foreground)" }}
              >
                <ShoppingBag size={18} /> COMMANDER SUR WHATSAPP
              </a>
            </div>

            {/* Description (Compressed) */}
            <div className="mb-10 pt-10 border-t" style={{ borderColor: "var(--border-light)" }}>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--foreground)" }}>Description</h3>
              <p className="text-[13px] leading-relaxed" style={{ color: "var(--foreground-muted)" }}>
                {product.description || "Une pièce d'exception conçue avec des matériaux nobles. Cette création incarne l'élégance minimaliste et le raffinement signature de notre maison."}
              </p>
            </div>

            {/* Reassurance Features (More compact) */}
            <div className="grid grid-cols-1 gap-4 pt-10 border-t" style={{ borderColor: "var(--border-light)" }}>
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.1em]">
                 <div className="p-2 bg-[var(--background-secondary)]"><ShieldCheck size={16} className="text-[var(--primary)]" /></div>
                 <span>Paiement à la Livraison</span>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.1em]">
                 <div className="p-2 bg-[var(--background-secondary)]"><Package size={16} className="text-[var(--primary)]" /></div>
                 <span>Livraison Express Gratuite</span>
              </div>
            </div>

          </div>
          
          {/* Social Proof is now part of the right-side scrolls if the content overflows */}
          <div className="mt-20 lg:mt-32">
            <SocialProof />
          </div>
        </div>
      </div>

      {/* Checkout components */}
      <CheckoutDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        product={product} 
        selectedColor={selectedColor} 
        selectedSize={selectedSize} 
      />
    </div>
  );
}
