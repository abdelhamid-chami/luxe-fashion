"use client";

import { useState, useMemo } from "react";
import { Product, resolveColor } from "@/lib/data";
import ProductCard from "./ProductCard";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const PAGE_SIZE = 12;
const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "TU"];

const CATEGORY_LABELS: Record<string, string> = {
  femme: "Femme",
  homme: "Homme",
  accessoires: "Accessoires",
  maison: "Maison",
  enfants: "Enfants",
};

interface Props {
  products: any[];
  showCategoryFilter?: boolean;
}

function normalise(p: any): Product & { sizes: string[] } {
  return {
    ...p,
    isOnSale:        p.isOnSale        ?? p.is_on_sale,
    isNew:           p.isNew           ?? p.is_new,
    oldPrice:        p.oldPrice        ?? p.old_price,
    promoPercentage: p.promoPercentage ?? p.promo_percentage ?? 0,
    promoPrice:      p.promoPrice      ?? p.promo_price,
    colors:          Array.isArray(p.colors) ? p.colors : [],
    sizes:           Array.isArray(p.sizes)  ? p.sizes  : ["XS","S","M","L","XL","XXL"],
  };
}

export default function FilteredProductGrid({ products, showCategoryFilter = false }: Props) {
  const [selColors,     setSelColors]     = useState<string[]>([]);
  const [selSizes,      setSelSizes]      = useState<string[]>([]);
  const [selCategories, setSelCategories] = useState<string[]>([]);
  const [page,          setPage]          = useState(1);

  const items = useMemo(() => products.map(normalise), [products]);

  const availableColors = useMemo(() => {
    const s = new Set<string>();
    items.forEach(p => p.colors.forEach((c: string) => s.add(c)));
    return Array.from(s);
  }, [items]);

  const availableSizes = useMemo(() => {
    const s = new Set<string>();
    items.forEach(p => p.sizes.forEach((sz: string) => s.add(sz)));
    return SIZE_ORDER.filter(sz => s.has(sz));
  }, [items]);

  const availableCategories = useMemo(() => {
    const s = new Set<string>();
    items.forEach(p => p.category && s.add(p.category));
    return Array.from(s);
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter(p => {
      if (selColors.length     > 0 && !selColors.some(c  => p.colors.includes(c)))    return false;
      if (selSizes.length      > 0 && !selSizes.some(sz => p.sizes.includes(sz)))     return false;
      if (selCategories.length > 0 && !selCategories.includes(p.category))            return false;
      return true;
    });
  }, [items, selColors, selSizes, selCategories]);

  const totalPages  = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated   = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const activeCount = selColors.length + selSizes.length + selCategories.length;

  function goPage(n: number) { setPage(Math.max(1, Math.min(totalPages, n))); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function toggle<T>(set: T[], val: T): T[] { return set.includes(val) ? set.filter(x => x !== val) : [...set, val]; }
  function reset() { setSelColors([]); setSelSizes([]); setSelCategories([]); setPage(1); }

  // Page number range (show at most 5 pages around current)
  const pageNums = useMemo(() => {
    const half = 2;
    let start = Math.max(1, currentPage - half);
    let end   = Math.min(totalPages, currentPage + half);
    if (end - start < 4) {
      if (start === 1) end   = Math.min(totalPages, start + 4);
      else             start = Math.max(1, end - 4);
    }
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [currentPage, totalPages]);

  return (
    <div>
      {/* ── FILTER BAR ── */}
      <div
        className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-10 pb-6 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        {/* Count */}
        <span className="label-caps text-[9px]" style={{ color: "var(--foreground-muted)" }}>
          {filtered.length} produit{filtered.length !== 1 ? "s" : ""}
        </span>

        <div className="flex-1" />

        {/* Genre / category */}
        {showCategoryFilter && availableCategories.length > 1 && (
          <div className="flex items-center gap-2">
            <span className="label-caps text-[8px]" style={{ color: "var(--foreground-muted)" }}>Genre</span>
            <div className="flex gap-1.5">
              {availableCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setSelCategories(toggle(selCategories, cat)); setPage(1); }}
                  className="px-3 py-1.5 text-[10px] uppercase tracking-widest transition-colors"
                  style={{
                    background:   selCategories.includes(cat) ? "var(--foreground)" : "transparent",
                    color:        selCategories.includes(cat) ? "var(--background)" : "var(--foreground-muted)",
                    border:       "1px solid",
                    borderColor:  selCategories.includes(cat) ? "var(--foreground)" : "var(--border)",
                  }}
                >
                  {CATEGORY_LABELS[cat] ?? cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Taille */}
        {availableSizes.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="label-caps text-[8px]" style={{ color: "var(--foreground-muted)" }}>Taille</span>
            <div className="flex gap-1">
              {availableSizes.map(sz => (
                <button
                  key={sz}
                  onClick={() => { setSelSizes(toggle(selSizes, sz)); setPage(1); }}
                  className="min-w-[36px] h-9 px-2 text-[10px] font-medium transition-colors"
                  style={{
                    background:  selSizes.includes(sz) ? "var(--foreground)" : "transparent",
                    color:       selSizes.includes(sz) ? "var(--background)" : "var(--foreground-muted)",
                    border:      "1px solid",
                    borderColor: selSizes.includes(sz) ? "var(--foreground)" : "var(--border-light)",
                  }}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Couleur */}
        {availableColors.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="label-caps text-[8px]" style={{ color: "var(--foreground-muted)" }}>Couleur</span>
            <div className="flex gap-1.5 flex-wrap">
              {availableColors.map(color => {
                const active = selColors.includes(color);
                return (
                  <button
                    key={color}
                    title={color}
                    onClick={() => { setSelColors(toggle(selColors, color)); setPage(1); }}
                    className="transition-all"
                    style={{
                      width:       active ? 22 : 18,
                      height:      active ? 22 : 18,
                      borderRadius: "50%",
                      background:  resolveColor(color),
                      border:      active ? "2px solid var(--foreground)" : "1px solid rgba(0,0,0,0.12)",
                      outline:     active ? "2px solid var(--background)" : "none",
                      outlineOffset: "2px",
                    }}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Reset */}
        {activeCount > 0 && (
          <button
            onClick={reset}
            className="flex items-center gap-1 text-[10px] uppercase tracking-widest transition-opacity hover:opacity-50"
            style={{ color: "var(--foreground-muted)" }}
          >
            <X size={11} /> Effacer ({activeCount})
          </button>
        )}
      </div>

      {/* ── GRID ── */}
      {paginated.length === 0 ? (
        <div className="py-24 text-center">
          <p style={{ color: "var(--foreground-muted)" }}>Aucun produit ne correspond à ces filtres.</p>
          <button onClick={reset} className="mt-4 text-sm underline opacity-60 hover:opacity-100 transition-opacity">
            Effacer les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-x-8 md:gap-y-12">
          {paginated.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}

      {/* ── PAGINATION ── */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-16">
          <button
            onClick={() => goPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="w-10 h-10 flex items-center justify-center transition-colors disabled:opacity-25 hover:opacity-60"
            style={{ border: "1px solid var(--border)" }}
          >
            <ChevronLeft size={15} strokeWidth={1.5} />
          </button>

          {pageNums[0] > 1 && (
            <>
              <button onClick={() => goPage(1)} className="w-10 h-10 text-sm transition-colors hover:opacity-60" style={{ border: "1px solid var(--border)", color: "var(--foreground-muted)" }}>1</button>
              {pageNums[0] > 2 && <span className="px-1 text-sm" style={{ color: "var(--foreground-muted)" }}>…</span>}
            </>
          )}

          {pageNums.map(n => (
            <button
              key={n}
              onClick={() => goPage(n)}
              className="w-10 h-10 text-sm transition-colors"
              style={{
                background:  n === currentPage ? "var(--foreground)" : "transparent",
                color:       n === currentPage ? "var(--background)" : "var(--foreground-muted)",
                border:      "1px solid",
                borderColor: n === currentPage ? "var(--foreground)" : "var(--border)",
                fontWeight:  n === currentPage ? 500 : 400,
              }}
            >
              {n}
            </button>
          ))}

          {pageNums[pageNums.length - 1] < totalPages && (
            <>
              {pageNums[pageNums.length - 1] < totalPages - 1 && <span className="px-1 text-sm" style={{ color: "var(--foreground-muted)" }}>…</span>}
              <button onClick={() => goPage(totalPages)} className="w-10 h-10 text-sm transition-colors hover:opacity-60" style={{ border: "1px solid var(--border)", color: "var(--foreground-muted)" }}>{totalPages}</button>
            </>
          )}

          <button
            onClick={() => goPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="w-10 h-10 flex items-center justify-center transition-colors disabled:opacity-25 hover:opacity-60"
            style={{ border: "1px solid var(--border)" }}
          >
            <ChevronRight size={15} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </div>
  );
}
