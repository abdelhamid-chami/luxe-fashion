"use client";

import { motion } from "framer-motion";

export type CategoryKey = "tout" | "femme" | "homme" | "accessoires" | "maison" | "enfants";

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "tout",        label: "Tout" },
  { key: "femme",       label: "Femme" },
  { key: "homme",       label: "Homme" },
  { key: "accessoires", label: "Accessoires" },
  { key: "maison",      label: "Maison" },
  { key: "enfants",     label: "Enfants" },
];

interface CategoryFilterProps {
  active: CategoryKey;
  onChange: (cat: CategoryKey) => void;
  counts?: Partial<Record<CategoryKey, number>>;
}

export default function CategoryFilter({ active, onChange, counts }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filtrer par catégorie">
      {CATEGORIES.map(({ key, label }) => {
        const isActive = active === key;
        const count = counts?.[key];
        return (
          <button
            key={key}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
            className="relative px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 overflow-hidden border"
            style={{
              borderColor: isActive ? "var(--primary)" : "var(--border-light)",
              color: isActive ? "var(--primary-foreground)" : "var(--foreground-muted)",
              background: isActive ? "var(--primary)" : "transparent",
            }}
          >
            {isActive && (
              <motion.span
                layoutId="category-filter-bg"
                className="absolute inset-0"
                style={{ background: "var(--primary)" }}
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {label}
              {count !== undefined && (
                <span
                  className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{
                    background: isActive ? "rgba(255,255,255,0.2)" : "var(--background-elevated)",
                    color: isActive ? "white" : "var(--foreground-muted)",
                  }}
                >
                  {count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
