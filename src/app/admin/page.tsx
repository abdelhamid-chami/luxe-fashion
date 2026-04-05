"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { getOrders, updateOrderStatus, deleteOrder } from "@/app/actions/order";
import { getProducts, createProduct, deleteProduct, updateProduct, uploadProductImage } from "@/app/actions/product";
import { logoutAdmin } from "@/app/actions/auth";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp, Users, ShoppingBag, Download,
  Settings, LogOut, X, Trash2, Edit, Check,
  Clock, CheckCircle, XCircle, Package, Upload, ImageIcon, Percent
} from "lucide-react";
import { PRESET_COLORS, resolveColor } from "@/lib/data";

// ─── Types ───────────────────────────────────────────────────────────────────

type ToastType = "success" | "error" | "info";
interface Toast { id: number; message: string; type: ToastType }
interface ConfirmState { open: boolean; message: string; onConfirm: () => void }

// (mock data removed — all data comes from Supabase)

// ─── Status helpers ───────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; icon: any }> = {
  "En attente": { label: "En attente", bg: "bg-amber-500/10",   text: "text-amber-500",   icon: Clock },
  "Confirmé":   { label: "Confirmé",   bg: "bg-blue-500/10",    text: "text-blue-400",    icon: CheckCircle },
  "Expédié":    { label: "Expédié",    bg: "bg-emerald-500/10", text: "text-emerald-400", icon: Package },
  "Annulé":     { label: "Annulé",     bg: "bg-red-500/10",     text: "text-red-400",     icon: XCircle },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG["En attente"];
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${cfg.bg} ${cfg.text}`}>
      <Icon size={10} />{cfg.label}
    </span>
  );
}

// ─── Color Picker ─────────────────────────────────────────────────────────────

function ColorPicker({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const toggle = (color: string) => {
    onChange(value.includes(color) ? value.filter(c => c !== color) : [...value, color]);
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2">
        {PRESET_COLORS.map(color => {
          const selected = value.includes(color);
          return (
            <button
              key={color}
              type="button"
              title={color}
              onClick={() => toggle(color)}
              className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-medium border transition-all"
              style={{
                borderColor: selected ? "var(--primary)" : "var(--border-light)",
                background: selected ? "var(--primary)/10" : "transparent",
                color: selected ? "var(--primary)" : "var(--foreground-muted)",
              }}
            >
              <span
                className="w-3 h-3 rounded-full border border-black/10 shrink-0"
                style={{ background: resolveColor(color) }}
              />
              {color}
              {selected && <Check size={9} />}
            </button>
          );
        })}
      </div>
      {value.length > 0 && (
        <p className="text-[10px] text-[var(--foreground-muted)]">
          Sélectionnées : {value.join(", ")}
        </p>
      )}
    </div>
  );
}

// ─── Image Upload Zone ────────────────────────────────────────────────────────

function ImageUploadZone({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) { setUploadError("Format invalide — image uniquement."); return; }
    setUploadError(null);

    // Show local preview immediately
    const reader = new FileReader();
    reader.onload = e => onChange(e.target?.result as string);
    reader.readAsDataURL(file);

    // Try Supabase Storage upload
    setIsUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const result = await uploadProductImage(fd);
    setIsUploading(false);
    if (result.success && result.url) {
      onChange(result.url);
    }
    // If upload fails we keep the base64 preview — user can also enter URL manually
  }, [onChange]);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <div
        className="relative border-2 border-dashed transition-colors cursor-pointer"
        style={{ borderColor: isDragging ? "var(--primary)" : "var(--border-light)", minHeight: 120 }}
        onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
        />

        {value && (value.startsWith("data:") || value.startsWith("http") || value.startsWith("/")) ? (
          <div className="relative w-full h-32">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="Aperçu" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-[10px] uppercase tracking-widest">Changer</span>
            </div>
            {isUploading && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 gap-2 text-[var(--foreground-muted)]">
            <Upload size={20} className="opacity-40" />
            <p className="text-[11px] text-center">Déposer une image ou <span style={{ color: "var(--primary)" }}>parcourir</span></p>
            <p className="text-[10px] opacity-50">PNG, JPG, WEBP — max 5 MB</p>
          </div>
        )}
      </div>

      {uploadError && <p className="text-[11px]" style={{ color: "var(--destructive)" }}>{uploadError}</p>}

      {/* URL fallback */}
      <div className="flex items-center gap-2">
        <ImageIcon size={12} className="text-[var(--foreground-muted)] shrink-0" />
        <input
          type="text"
          value={value.startsWith("data:") ? "" : value}
          onChange={e => onChange(e.target.value)}
          placeholder="Ou coller une URL d'image..."
          className="flex-1 p-2 bg-transparent border text-[11px] outline-none"
          style={{ borderColor: "var(--border-light)" }}
        />
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const [orders, setOrders]           = useState<any[]>([]);
  const [products, setProducts]       = useState<any[]>([]);
  const [activeTab, setActiveTab]     = useState<"orders"|"products"|"add-product"|"clients">("orders");
  const [orderFilter, setOrderFilter] = useState<"non-confirmees" | "confirmees">("non-confirmees");
  const [isLoading, setIsLoading]     = useState(true);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  // Toast
  const [toasts, setToasts] = useState<Toast[]>([]);
  // Confirm
  const [confirmState, setConfirmState] = useState<ConfirmState>({ open: false, message: "", onConfirm: () => {} });
  // Promo modal
  const [promoModal, setPromoModal] = useState<{ open: boolean; product: any | null }>({ open: false, product: null });
  const [promoPercent, setPromoPercent] = useState(20);

  // Add-product form state
  const [newProduct, setNewProduct] = useState({
    name: "", subtitle: "", description: "", price: "",
    category: "femme", stock: "10", image: "", colors: [] as string[],
  });

  // Edit form image + colors
  const [editImage, setEditImage]   = useState("");
  const [editColors, setEditColors] = useState<string[]>([]);

  // ── Toast helpers ─────────────────────────────────────────────────────────
  const showToast = (message: string, type: ToastType = "success") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  };
  const askConfirm = (message: string, onConfirm: () => void) =>
    setConfirmState({ open: true, message, onConfirm });

  // ── Data load ─────────────────────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const ordersRes = await getOrders();
      if (ordersRes.success) {
        setOrders((ordersRes.data ?? []).map((o: any) => ({
          id: o.id, customer: o.customer_name, phone: o.phone, city: o.city,
          address: o.address, product: o.product_name, color: o.color, size: o.size,
          amount: o.total_amount, status: o.status,
          date: new Date(o.created_at).toLocaleDateString("fr-FR"),
        })));
      }

      const productsRes = await getProducts();
      if (productsRes.success) setProducts(productsRes.data ?? []);
      setIsLoading(false);
    })();
  }, []);

  // Sync edit modal state when product is selected
  useEffect(() => {
    if (editingProduct) {
      setEditImage(editingProduct.image || "");
      setEditColors(editingProduct.colors || []);
    }
  }, [editingProduct]);

  // ── Order actions ─────────────────────────────────────────────────────────
  const handleStatusChange = async (orderId: string | number, newStatus: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    const res = await updateOrderStatus(String(orderId), newStatus);
    if (!res.success) showToast("Erreur mise à jour statut.", "error");
  };
  const handleConfirmOrder = (orderId: string | number) => {
    handleStatusChange(orderId, "Confirmé");
    showToast("Commande confirmée.");
  };
  const handleDeleteOrder = (orderId: string) =>
    askConfirm("Supprimer cette commande ?", async () => {
      const res = await deleteOrder(orderId);
      if (res.success) { setOrders(prev => prev.filter(o => o.id !== orderId)); showToast("Commande supprimée.", "info"); }
      else showToast("Erreur: " + res.error, "error");
    });

  // ── Product actions ───────────────────────────────────────────────────────
  const handleDeleteProduct = (id: number) =>
    askConfirm("Supprimer ce produit ?", async () => {
      const res = await deleteProduct(id);
      if (res.success) { setProducts(prev => prev.filter(p => p.id !== id)); showToast("Produit supprimé.", "info"); }
      else showToast("Erreur: " + res.error, "error");
    });

  const handlePromoToggle = (product: any) => {
    if (product.is_on_sale) {
      // Turn OFF promo
      askConfirm("Désactiver la promotion sur ce produit ?", async () => {
        const originalPrice = product.old_price || product.price;
        await updateProduct(product.id, {
          is_on_sale: false, price: originalPrice,
          old_price: null, promo_percentage: 0, promo_price: null, tag: null,
        });
        setProducts(prev => prev.map(p => p.id === product.id
          ? { ...p, is_on_sale: false, price: originalPrice, old_price: null, promo_percentage: 0, promo_price: null }
          : p));
        showToast("Promotion désactivée.");
      });
    } else {
      // Turn ON → show modal
      setPromoPercent(20);
      setPromoModal({ open: true, product });
    }
  };

  const applyPromo = async () => {
    const product = promoModal.product;
    if (!product) return;
    const basePrice = parseFloat(String(product.price).replace(/\s/g, "").replace(",", ".")) || 0;
    const discounted = Math.round(basePrice * (1 - promoPercent / 100));
    const promoPrice = discounted.toLocaleString("fr-FR");
    const tag = `-${promoPercent}%`;

    await updateProduct(product.id, {
      is_on_sale: true, old_price: product.price,
      promo_percentage: promoPercent, promo_price: promoPrice, tag,
    });
    setProducts(prev => prev.map(p => p.id === product.id
      ? { ...p, is_on_sale: true, old_price: p.price, promo_percentage: promoPercent, promo_price: promoPrice, tag }
      : p));
    setPromoModal({ open: false, product: null });
    showToast(`Promo −${promoPercent}% appliquée.`);
  };

  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      showToast("Nom, prix et image sont requis.", "error"); return;
    }
    const data = {
      name: newProduct.name, subtitle: newProduct.subtitle,
      description: newProduct.description, price: newProduct.price,
      category: newProduct.category, image: newProduct.image,
      colors: newProduct.colors, stock: parseInt(newProduct.stock) || 10,
    };
    const res = await createProduct(data);
    if (res.success) {
      showToast("Produit ajouté !");
      setNewProduct({ name: "", subtitle: "", description: "", price: "", category: "femme", stock: "10", image: "", colors: [] });
      setActiveTab("products");
    } else {
      showToast("Erreur: " + res.error, "error");
    }
  };

  const handleUpdateProduct = async () => {
    if (!editingProduct) return;
    const data = {
      name:        (document.getElementById("edit-name") as HTMLInputElement)?.value,
      subtitle:    (document.getElementById("edit-subtitle") as HTMLInputElement)?.value,
      description: (document.getElementById("edit-desc") as HTMLTextAreaElement)?.value,
      price:       (document.getElementById("edit-price") as HTMLInputElement)?.value,
      category:    (document.getElementById("edit-category") as HTMLSelectElement)?.value,
      stock:       parseInt((document.getElementById("edit-stock") as HTMLInputElement)?.value) || 0,
      image:       editImage,
      colors:      editColors,
    };
    const res = await updateProduct(editingProduct.id, data);
    if (res.success) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...data } : p));
      setEditingProduct(null);
      showToast("Produit mis à jour.");
    } else {
      showToast("Erreur: " + res.error, "error");
    }
  };

  const handleLogout = async () => logoutAdmin();
  const exportCSV = () => {
    const headers = ["ID","Client","Mobile","Ville","Produit","Couleur","Taille","Total DH","Statut","Date"];
    const csv = "data:text/csv;charset=utf-8," + headers.join(",") + "\n"
      + orders.map(o => [o.id, o.customer, o.phone, o.city, o.product, o.color, o.size, o.amount, o.status, o.date].join(",")).join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csv);
    link.download = `luxe_commandes_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
  };

  const pendingOrders   = orders.filter(o => o.status === "En attente");
  const confirmedOrders = orders.filter(o => o.status === "Confirmé" || o.status === "Expédié");
  const cancelledOrders = orders.filter(o => o.status === "Annulé");
  const visibleOrders   = orderFilter === "non-confirmees" ? pendingOrders : confirmedOrders;
  const totalRevenue    = confirmedOrders.reduce((s, o) => s + (Number(o.amount) || 0), 0);

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen pt-24 pb-12 px-6 md:px-12 max-w-[1600px] mx-auto flex gap-8">

      {/* ── Sidebar ── */}
      <aside className="w-64 hidden lg:flex flex-col border-r h-[calc(100vh-8rem)] pr-8 sticky top-24" style={{ borderColor: "var(--border-light)" }}>
        <h2 className="text-xl tracking-widest font-light mb-10 text-[var(--primary)]" style={{ fontFamily: "var(--font-serif)" }}>
          LUXE <span className="text-[10px] uppercase font-sans tracking-normal ml-2">Admin</span>
        </h2>
        <nav className="flex flex-col gap-2 flex-1">
          {[
            { id: "orders",      icon: ShoppingBag, label: "Commandes",      badge: pendingOrders.length || undefined },
              { id: "products",    icon: Settings,    label: "Catalogue" },
            { id: "add-product", icon: null,        label: "+ Ajouter Produit" },
            { id: "clients",     icon: Users,       label: "Clients" },
          ].map(({ id, icon: Icon, label, badge }) => (
            <button key={id} onClick={() => setActiveTab(id as any)}
              className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${activeTab === id ? "bg-[var(--primary)] text-white" : "text-[var(--foreground-muted)] hover:text-black"}`}
            >
              {Icon && <Icon size={16} />}
              <span className="flex-1 text-left">{label}</span>
              {badge !== undefined && (
                <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center">{badge}</span>
              )}
            </button>
          ))}
        </nav>
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-sm text-[var(--foreground-muted)] hover:text-[var(--destructive)] transition-colors mt-auto">
          <LogOut size={16} /> Déconnexion
        </button>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 min-w-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <h1 className="text-3xl font-light text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
            {activeTab === "add-product" ? "Nouveau Produit" : "Tableau de Bord"}
          </h1>
          {activeTab !== "add-product" && (
            <button onClick={exportCSV} className="btn-secondary py-2.5 px-4 flex items-center gap-2">
              <Download size={14} /> Exporter CSV
            </button>
          )}
        </div>

        {/* KPI */}
        {activeTab !== "add-product" && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { label: "Chiffre d'affaires", value: `${totalRevenue.toLocaleString("fr-FR")} DH`, icon: TrendingUp, sub: "confirmées" },
              { label: "En attente",         value: pendingOrders.length,   icon: Clock,       sub: "à confirmer" },
              { label: "Confirmées",         value: confirmedOrders.length, icon: CheckCircle, sub: "ce mois" },
              { label: "Annulées",           value: cancelledOrders.length, icon: XCircle,     sub: "ce mois" },
            ].map(({ label, value, icon: Icon, sub }) => (
              <div key={label} className="p-5 border bg-[var(--background-secondary)] hover:border-[var(--primary)] transition-colors" style={{ borderColor: "var(--border-light)" }}>
                <div className="flex justify-between items-start mb-3">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--foreground-muted)]">{label}</p>
                  <Icon size={14} className="text-[var(--primary)]" />
                </div>
                <p className="text-2xl font-light mb-1" style={{ fontFamily: "var(--font-serif)" }}>{value}</p>
                <p className="text-[10px] text-[var(--foreground-muted)]">{sub}</p>
              </div>
            ))}
          </div>
        )}

        {/* Mobile tabs */}
        <div className="lg:hidden flex mb-6 border-b" style={{ borderColor: "var(--border-light)" }}>
          {[["orders","Commandes"],["products","Catalogue"],["add-product","+ Produit"],["clients","Clients"]].map(([id, label]) => (
            <button key={id} onClick={() => setActiveTab(id as any)}
              className={`flex-1 pb-4 text-sm font-medium ${activeTab === id ? "border-b-2 text-[var(--primary)] border-[var(--primary)]" : "text-[var(--foreground-muted)]"}`}
            >{label}</button>
          ))}
        </div>

        {/* ── ORDERS ── */}
        {activeTab === "orders" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex gap-1 mb-6 p-1 bg-[var(--background-secondary)] border w-fit" style={{ borderColor: "var(--border-light)" }}>
              {[
                { key: "non-confirmees" as const, icon: Clock,        label: "Non confirmées", count: pendingOrders.length,   color: "bg-amber-500" },
                { key: "confirmees"    as const, icon: CheckCircle,   label: "Confirmées",     count: confirmedOrders.length, color: "bg-[var(--primary)]" },
              ].map(({ key, icon: Icon, label, count, color }) => (
                <button key={key} onClick={() => setOrderFilter(key)}
                  className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 ${orderFilter === key ? `${color} text-white` : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"}`}
                >
                  <Icon size={12} />
                  {label}
                  <span className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${orderFilter === key ? "bg-white/20" : "bg-[var(--background-elevated)]"}`}>{count}</span>
                </button>
              ))}
            </div>

            {visibleOrders.length === 0 ? (
              <div className="py-20 text-center border" style={{ borderColor: "var(--border-light)" }}>
                <p className="text-sm text-[var(--foreground-muted)]">
                  {orderFilter === "non-confirmees" ? "Aucune commande en attente." : "Aucune commande confirmée."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto border" style={{ borderColor: "var(--border-light)" }}>
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-[var(--background-elevated)] border-b" style={{ borderColor: "var(--border-light)" }}>
                    <tr>
                      {["ID","Client","Ville","Produit","Détails","Montant","Statut","Actions"].map(h => (
                        <th key={h} className="px-5 py-4 text-[10px] uppercase tracking-wider font-medium text-[var(--foreground-muted)]">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--border-light)" }}>
                    <AnimatePresence>
                      {visibleOrders.map((order: any) => (
                        <motion.tr key={order.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          className="hover:bg-[rgba(255,255,255,0.02)] transition-colors"
                        >
                          <td className="px-5 py-4 font-mono text-[11px] text-[var(--foreground-muted)]">{String(order.id).slice(0,12)}</td>
                          <td className="px-5 py-4">
                            <p className="font-medium text-sm">{order.customer}</p>
                            <p className="text-[11px] text-[var(--foreground-muted)]">{order.phone}</p>
                            <p className="text-[10px] text-[var(--foreground-muted)] mt-0.5">{order.date}</p>
                          </td>
                          <td className="px-5 py-4 text-sm">{order.city}</td>
                          <td className="px-5 py-4 text-sm text-[var(--foreground-muted)] max-w-[140px] truncate">{order.product}</td>
                          <td className="px-5 py-4">
                            <p className="text-[11px] text-[var(--foreground-muted)]">Couleur: {order.color || "—"}</p>
                            <p className="text-[11px] text-[var(--foreground-muted)]">Taille: {order.size || "—"}</p>
                          </td>
                          <td className="px-5 py-4 font-mono font-medium text-sm">{Number(order.amount).toLocaleString("fr-FR")} DH</td>
                          <td className="px-5 py-4"><StatusBadge status={order.status} /></td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              {order.status === "En attente" ? (
                                <button onClick={() => handleConfirmOrder(order.id)}
                                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--primary)] text-white text-[10px] font-semibold uppercase tracking-wider hover:opacity-80 transition-opacity"
                                >
                                  <Check size={11} /> Confirmer
                                </button>
                              ) : (
                                <select value={order.status} onChange={e => handleStatusChange(order.id, e.target.value)}
                                  className="bg-transparent border text-xs outline-none px-2 py-1.5" style={{ borderColor: "var(--border-light)" }}
                                >
                                  <option value="Confirmé" className="bg-white text-black">Confirmé</option>
                                  <option value="Expédié"  className="bg-white text-black">Expédié</option>
                                  <option value="Annulé"   className="bg-white text-black">Annulé</option>
                                </select>
                              )}
                              <button onClick={() => handleDeleteOrder(order.id)} className="p-1.5 hover:text-[var(--destructive)] transition-colors"><Trash2 size={13} /></button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            )}

            {cancelledOrders.length > 0 && (
              <details className="mt-6 border group" style={{ borderColor: "var(--border-light)" }}>
                <summary className="px-5 py-4 text-xs uppercase tracking-widest text-[var(--foreground-muted)] cursor-pointer hover:text-[var(--foreground)] flex items-center gap-2 select-none list-none">
                  <XCircle size={12} className="text-red-400" />
                  Annulées ({cancelledOrders.length})
                  <span className="ml-auto">▾</span>
                </summary>
                <div className="overflow-x-auto border-t" style={{ borderColor: "var(--border-light)" }}>
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <tbody className="divide-y" style={{ borderColor: "var(--border-light)" }}>
                      {cancelledOrders.map((o: any) => (
                        <tr key={o.id} className="opacity-60">
                          <td className="px-5 py-3 font-mono text-[11px]">{String(o.id).slice(0,12)}</td>
                          <td className="px-5 py-3 text-sm">{o.customer}</td>
                          <td className="px-5 py-3 text-sm text-[var(--foreground-muted)]">{o.product}</td>
                          <td className="px-5 py-3 font-mono text-sm">{Number(o.amount).toLocaleString("fr-FR")} DH</td>
                          <td className="px-5 py-3 text-xs text-[var(--foreground-muted)]">{o.date}</td>
                          <td className="px-5 py-3"><button onClick={() => handleDeleteOrder(o.id)} className="p-1.5 hover:text-[var(--destructive)] transition-colors"><Trash2 size={13} /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            )}
          </motion.div>
        )}

        {/* ── PRODUCTS ── */}
        {activeTab === "products" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((product: any) => (
              <div key={product.id} className="p-6 border flex flex-col justify-between" style={{ borderColor: "var(--border-light)", background: "var(--background-secondary)" }}>
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-medium text-[var(--foreground)]">{product.name}</h3>
                      <p className="text-[11px] text-[var(--foreground-muted)] mt-0.5 uppercase tracking-widest">{product.category} · Stock: {product.stock}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setEditingProduct(product)} className="p-1 hover:text-[var(--primary)] transition-colors"><Edit size={14} /></button>
                      <button onClick={() => handleDeleteProduct(product.id)} className="p-1 hover:text-[var(--destructive)] transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </div>

                  {/* Price display */}
                  <div className="flex items-baseline gap-2 mb-3">
                    {product.is_on_sale && product.old_price && (
                      <span className="text-sm line-through opacity-40" style={{ color: "var(--foreground-muted)" }}>{product.old_price} DH</span>
                    )}
                    <span className="text-xl font-light" style={{ fontFamily: "var(--font-serif)", color: product.is_on_sale ? "var(--destructive)" : "var(--primary)" }}>
                      {product.price} DH
                    </span>
                    {product.is_on_sale && product.promo_percentage > 0 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-[var(--destructive)]/10 text-[var(--destructive)]">−{product.promo_percentage}%</span>
                    )}
                  </div>

                  {/* Color dots */}
                  {product.colors?.length > 0 && (
                    <div className="flex gap-1.5 mb-4">
                      {product.colors.map((c: string, i: number) => (
                        <div key={i} title={c} className="w-3 h-3 rounded-full border border-black/10" style={{ background: resolveColor(c) }} />
                      ))}
                    </div>
                  )}
                </div>

                {/* Promo toggle */}
                <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "var(--border-light)" }}>
                  <div className="flex items-center gap-2">
                    <Percent size={12} className="text-[var(--foreground-muted)]" />
                    <span className="text-xs text-[var(--foreground-muted)]">
                      {product.is_on_sale ? `Promo active — −${product.promo_percentage}%` : "Activer promo"}
                    </span>
                  </div>
                  <button onClick={() => handlePromoToggle(product)}
                    className={`w-12 h-6 rounded-full flex items-center px-1 transition-colors ${product.is_on_sale ? "bg-[var(--destructive)]" : "bg-[#333]"}`}
                  >
                    <motion.div layout className="w-4 h-4 rounded-full bg-white" animate={{ x: product.is_on_sale ? 24 : 0 }} />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* ── ADD PRODUCT ── */}
        {activeTab === "add-product" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-8 border w-full max-w-3xl" style={{ borderColor: "var(--border-light)", background: "var(--background-secondary)" }}>
            <h2 className="text-xl font-light mb-6" style={{ fontFamily: "var(--font-serif)" }}>Détails du Produit</h2>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Titre (Nom) *</label>
                  <input value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))}
                    type="text" className="w-full p-3 bg-transparent border text-sm" style={{ borderColor: "var(--border-light)" }} placeholder="Ex: Manteau Cachemire" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Sous-titre</label>
                  <input value={newProduct.subtitle} onChange={e => setNewProduct(p => ({ ...p, subtitle: e.target.value }))}
                    type="text" className="w-full p-3 bg-transparent border text-sm" style={{ borderColor: "var(--border-light)" }} placeholder="Ex: Collection Hiver" />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Description</label>
                <textarea value={newProduct.description} onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))}
                  rows={3} className="w-full p-3 bg-transparent border text-sm resize-y" style={{ borderColor: "var(--border-light)" }} placeholder="Description complète..." />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Prix (DH) *</label>
                  <input value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))}
                    type="text" className="w-full p-3 bg-transparent border text-sm" style={{ borderColor: "var(--border-light)" }} placeholder="1 250" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Catégorie</label>
                  <select value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))}
                    className="w-full p-3 bg-transparent border text-sm" style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }}>
                    <option value="femme"       className="bg-white text-black">Femme</option>
                    <option value="homme"       className="bg-white text-black">Homme</option>
                    <option value="accessoires" className="bg-white text-black">Accessoires</option>
                    <option value="maison"      className="bg-white text-black">Maison</option>
                    <option value="enfants"     className="bg-white text-black">Enfants</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Stock</label>
                  <input value={newProduct.stock} onChange={e => setNewProduct(p => ({ ...p, stock: e.target.value }))}
                    type="number" className="w-full p-3 bg-transparent border text-sm" style={{ borderColor: "var(--border-light)" }} />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Image Principale *</label>
                <ImageUploadZone value={newProduct.image} onChange={url => setNewProduct(p => ({ ...p, image: url }))} />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Couleurs disponibles</label>
                <ColorPicker value={newProduct.colors} onChange={colors => setNewProduct(p => ({ ...p, colors }))} />
              </div>
              <div className="pt-4">
                <button onClick={handleAddProduct} className="btn-primary w-full md:w-auto px-8">Enregistrer le Produit</button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── CLIENTS TAB ── */}
        {activeTab === "clients" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {(() => {
              // Group orders by customer phone as unique identifier
              const clientMap: Record<string, { name: string; phone: string; city: string; orders: any[]; total: number }> = {};
              orders.forEach(o => {
                const key = o.phone || o.customer;
                if (!clientMap[key]) {
                  clientMap[key] = { name: o.customer, phone: o.phone, city: o.city, orders: [], total: 0 };
                }
                clientMap[key].orders.push(o);
                clientMap[key].total += Number(o.amount) || 0;
              });
              const clients = Object.values(clientMap).sort((a, b) => b.total - a.total);

              return clients.length === 0 ? (
                <div className="py-20 text-center border" style={{ borderColor: "var(--border-light)" }}>
                  <p className="text-sm text-[var(--foreground-muted)]">Aucun client pour le moment.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-[var(--foreground-muted)] mb-6">{clients.length} client{clients.length > 1 ? "s" : ""} au total</p>
                  {clients.map((client, i) => (
                    <details key={client.phone} className="border group" style={{ borderColor: "var(--border-light)" }}>
                      <summary className="flex items-center gap-4 px-6 py-4 cursor-pointer select-none list-none hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                        {/* Avatar */}
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0"
                          style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}>
                          {client.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[var(--foreground)] truncate">{client.name}</p>
                          <p className="text-[11px] text-[var(--foreground-muted)]">{client.phone} · {client.city}</p>
                        </div>
                        <div className="text-right shrink-0 mr-4">
                          <p className="text-sm font-medium" style={{ color: "var(--primary)" }}>{client.total.toLocaleString("fr-FR")} DH</p>
                          <p className="text-[10px] text-[var(--foreground-muted)]">{client.orders.length} commande{client.orders.length > 1 ? "s" : ""}</p>
                        </div>
                        <span className="text-[var(--foreground-muted)] text-xs group-open:rotate-180 transition-transform">▾</span>
                      </summary>

                      {/* Orders for this client */}
                      <div className="border-t" style={{ borderColor: "var(--border-light)" }}>
                        <table className="w-full text-sm">
                          <tbody className="divide-y" style={{ borderColor: "var(--border-light)" }}>
                            {client.orders.map((order: any) => (
                              <tr key={order.id} className="px-6">
                                <td className="px-6 py-3 font-mono text-[11px] text-[var(--foreground-muted)]">{String(order.id).slice(0, 12)}</td>
                                <td className="px-6 py-3 text-sm text-[var(--foreground-muted)] truncate max-w-[160px]">{order.product}</td>
                                <td className="px-6 py-3 text-[11px] text-[var(--foreground-muted)]">{order.color} · {order.size}</td>
                                <td className="px-6 py-3 font-mono text-sm">{Number(order.amount).toLocaleString("fr-FR")} DH</td>
                                <td className="px-6 py-3"><StatusBadge status={order.status} /></td>
                                <td className="px-6 py-3 text-[10px] text-[var(--foreground-muted)]">{order.date}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </details>
                  ))}
                </div>
              );
            })()}
          </motion.div>
        )}

        {/* ── Edit Product Modal ── */}
        <AnimatePresence>
          {editingProduct && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-2xl bg-[var(--background-secondary)] border p-8 max-h-[90vh] overflow-y-auto" style={{ borderColor: "var(--border-light)" }}
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-light" style={{ fontFamily: "var(--font-serif)" }}>Modifier le Produit</h2>
                  <button onClick={() => setEditingProduct(null)}><X size={24} /></button>
                </div>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div><label className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Nom</label><input id="edit-name" defaultValue={editingProduct.name} className="w-full bg-transparent border p-3 text-sm" style={{ borderColor: "var(--border-light)" }} /></div>
                    <div><label className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Sous-titre</label><input id="edit-subtitle" defaultValue={editingProduct.subtitle} className="w-full bg-transparent border p-3 text-sm" style={{ borderColor: "var(--border-light)" }} /></div>
                  </div>
                  <div><label className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Description</label><textarea id="edit-desc" defaultValue={editingProduct.description} rows={3} className="w-full bg-transparent border p-3 text-sm resize-none" style={{ borderColor: "var(--border-light)" }} /></div>
                  <div className="grid grid-cols-3 gap-6">
                    <div><label className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Prix (DH)</label><input id="edit-price" defaultValue={editingProduct.price} className="w-full bg-transparent border p-3 text-sm" style={{ borderColor: "var(--border-light)" }} /></div>
                    <div><label className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Stock</label><input id="edit-stock" type="number" defaultValue={editingProduct.stock} className="w-full bg-transparent border p-3 text-sm" style={{ borderColor: "var(--border-light)" }} /></div>
                    <div><label className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Catégorie</label>
                      <select id="edit-category" defaultValue={editingProduct.category} className="w-full bg-transparent border p-3 text-sm" style={{ borderColor: "var(--border-light)" }}>
                        <option value="femme"       className="bg-white text-black">Femme</option>
                        <option value="homme"       className="bg-white text-black">Homme</option>
                        <option value="accessoires" className="bg-white text-black">Accessoires</option>
                        <option value="maison"      className="bg-white text-black">Maison</option>
                        <option value="enfants"     className="bg-white text-black">Enfants</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Image</label>
                    <ImageUploadZone value={editImage} onChange={setEditImage} />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] mb-2 block">Couleurs</label>
                    <ColorPicker value={editColors} onChange={setEditColors} />
                  </div>
                  <div className="flex gap-4 pt-4">
                    <button onClick={handleUpdateProduct} className="flex-1 btn-primary py-4 justify-center">Sauvegarder</button>
                    <button onClick={() => setEditingProduct(null)} className="flex-1 border py-4 text-xs tracking-widest uppercase hover:bg-black/5 transition-colors" style={{ borderColor: "var(--border-light)" }}>Annuler</button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* ── Promo Modal ── */}
      <AnimatePresence>
        {promoModal.open && promoModal.product && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }}
              className="w-full max-w-sm p-8 border bg-[var(--background-secondary)]" style={{ borderColor: "var(--border-light)" }}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-light" style={{ fontFamily: "var(--font-serif)" }}>Configurer la Promo</h3>
                  <p className="text-xs text-[var(--foreground-muted)] mt-1">{promoModal.product.name}</p>
                </div>
                <button onClick={() => setPromoModal({ open: false, product: null })}><X size={18} /></button>
              </div>

              <div className="mb-6">
                <label className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] mb-3 block">
                  Pourcentage de réduction
                </label>
                <div className="flex items-center gap-4 mb-3">
                  <input
                    type="range" min={5} max={90} step={5}
                    value={promoPercent}
                    onChange={e => setPromoPercent(Number(e.target.value))}
                    className="flex-1 accent-[var(--primary)]"
                  />
                  <div className="flex items-center gap-1 w-16 border px-3 py-2" style={{ borderColor: "var(--border-light)" }}>
                    <span className="text-lg font-light" style={{ fontFamily: "var(--font-serif)" }}>{promoPercent}</span>
                    <span className="text-xs text-[var(--foreground-muted)]">%</span>
                  </div>
                </div>
                {/* Preview */}
                <div className="p-4 border" style={{ borderColor: "var(--border-light)", background: "var(--background)" }}>
                  <p className="text-[10px] uppercase tracking-widest text-[var(--foreground-muted)] mb-2">Aperçu du prix</p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm line-through opacity-40">{promoModal.product.price} DH</span>
                    <span className="text-2xl font-light" style={{ fontFamily: "var(--font-serif)", color: "var(--destructive)" }}>
                      {Math.round(
                        (parseFloat(String(promoModal.product.price).replace(/\s/g, "").replace(",", ".")) || 0)
                        * (1 - promoPercent / 100)
                      ).toLocaleString("fr-FR")} DH
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5" style={{ background: "var(--destructive)", color: "white" }}>
                      −{promoPercent}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={applyPromo} className="flex-1 btn-primary py-3 justify-center">
                  <Percent size={13} /> Appliquer
                </button>
                <button onClick={() => setPromoModal({ open: false, product: null })}
                  className="flex-1 border py-3 text-xs uppercase tracking-widest hover:bg-black/5 transition-colors" style={{ borderColor: "var(--border-light)" }}
                >Annuler</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Confirm Modal ── */}
      <AnimatePresence>
        {confirmState.open && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }}
              className="w-full max-w-sm p-8 border bg-[var(--background-secondary)]" style={{ borderColor: "var(--border-light)" }}
            >
              <p className="text-sm mb-8 leading-relaxed">{confirmState.message}</p>
              <div className="flex gap-3">
                <button onClick={() => { confirmState.onConfirm(); setConfirmState({ open: false, message: "", onConfirm: () => {} }); }}
                  className="flex-1 py-3 bg-[var(--destructive)] text-white text-xs uppercase tracking-widest font-semibold hover:opacity-80 transition-opacity"
                >Confirmer</button>
                <button onClick={() => setConfirmState({ open: false, message: "", onConfirm: () => {} })}
                  className="flex-1 py-3 border text-xs uppercase tracking-widest hover:bg-black/5 transition-colors" style={{ borderColor: "var(--border-light)" }}
                >Annuler</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Toast Stack ── */}
      <div className="fixed bottom-6 right-6 z-[300] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className={`pointer-events-auto flex items-center gap-3 px-5 py-3.5 border text-sm font-medium shadow-lg ${
                toast.type === "success" ? "bg-[var(--background-secondary)] border-emerald-500/30 text-emerald-400" :
                toast.type === "error"   ? "bg-[var(--background-secondary)] border-red-500/30 text-red-400" :
                                           "bg-[var(--background-secondary)] border-[var(--border-light)] text-[var(--foreground-muted)]"
              }`}
            >
              {toast.type === "success" && <Check size={14} />}
              {toast.type === "error"   && <X size={14} />}
              {toast.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
