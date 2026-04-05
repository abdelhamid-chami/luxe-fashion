"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Camera } from "lucide-react";

const instagramPosts = [
  { id: 1, img: "/images/hero.png" },
  { id: 2, img: "/images/collection-summer.png" },
  { id: 3, img: "/images/collection-editorial.png" },
  { id: 4, img: "/images/product-blazer.png" },
];

export default function SocialProof() {
  return (
    <section className="py-24 border-t" style={{ borderColor: "var(--border-light)" }}>
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-12 h-[1px] mb-6" style={{ background: "var(--primary)" }} />
          <h2 className="text-3xl font-light mb-4 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
            Vues sur Instagram
          </h2>
          <p className="text-sm max-w-sm" style={{ color: "var(--foreground-muted)" }}>
            Partagez vos looks avec le hashtag <span className="font-medium text-[var(--foreground)]">#LuxeMorocco</span>
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="contents" // To unwrap the grid children properly
          >
            {instagramPosts.map((post) => (
              <motion.a
                key={post.id}
                href="#"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                }}
                className="group relative aspect-square overflow-hidden bg-[var(--background-secondary)]"
              >
                <Image
                  src={post.img}
                  alt={`Instagram Post ${post.id}`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                
                {/* Overlay hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <Camera size={24} className="text-white" />
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
