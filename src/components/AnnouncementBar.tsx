"use client";

import { motion } from "framer-motion";

const MESSAGES = [
  "Livraison offerte dès 500 DH",
  "Nouvelle Collection Printemps–Été 2026",
  "Retours gratuits sous 30 jours",
  "Savoir-faire artisanal marocain",
];

export default function AnnouncementBar() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full overflow-hidden"
      style={{ background: "#7C1D2E", color: "#F8F5F0" }}
    >
      <div className="relative py-2">
        <div className="marquee-track">
          {[...MESSAGES, ...MESSAGES, ...MESSAGES, ...MESSAGES].map((msg, i) => (
            <span key={i} className="inline-flex items-center gap-10 px-10 whitespace-nowrap">
              <span className="label-caps" style={{ opacity: 0.85 }}>{msg}</span>
              <span style={{ opacity: 0.2, fontSize: "5px" }}>◆</span>
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
