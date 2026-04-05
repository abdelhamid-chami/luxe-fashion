"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  description?: string;
}

export default function PageHeader({ title, subtitle, description }: PageHeaderProps) {
  return (
    <div className="pt-32 md:pt-40 pb-16 md:pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1600px] mx-auto text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="w-8 h-[1px]" style={{ background: "var(--primary)" }} />
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.3em]"
            style={{ color: "var(--primary)" }}
          >
            {subtitle}
          </span>
          <div className="w-8 h-[1px]" style={{ background: "var(--primary)" }} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-light mb-6"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-base max-w-2xl text-center leading-relaxed"
            style={{ color: "var(--foreground-muted)" }}
          >
            {description}
          </motion.p>
        )}
      </div>
    </div>
  );
}
