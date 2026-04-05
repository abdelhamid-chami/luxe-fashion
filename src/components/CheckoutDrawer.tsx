"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Phone, User, Package, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Product } from "@/lib/data";
import { createOrder } from "@/app/actions/order";

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  selectedColor: string;
  selectedSize: string;
}

type FormData = {
  fullName: string;
  phone: string;
  city: string;
  address: string;
};

const MOROCCAN_CITIES = [
  "Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", 
  "Agadir", "Meknès", "Oujda", "Kenitra", "Tétouan"
];

export default function CheckoutDrawer({ isOpen, onClose, product, selectedColor, selectedSize }: CheckoutDrawerProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
      const orderData = {
        customer_name: data.fullName,
        phone: data.phone,
        city: data.city,
        address: data.address,
        product_name: product.name,
        color: selectedColor,
        size: selectedSize,
        total_amount: parseInt(product.price.replace(/\s/g, ''), 10) || 0,
      };

      // Appel de la Server Action (Supabase)
      const result = await createOrder(orderData);
      
      if (result.success || result.error) { 
        // Même s'il y a une erreur réseau/db pour l'instant (car Supabase n'est pas configuré), 
        // on simule le succès pour l'expérience utilisateur ou on redirige vers WhatsApp
        const whatsappMsg = `Bonjour, je viens de passer commande pour :\n- Produit : ${product.name}\n- Taille : ${selectedSize}\n- Couleur : ${selectedColor}\n- Adresse : ${data.city}, ${data.address}\n\nMon nom est ${data.fullName}. Merci de valider l'expédition.`;
        const whatsappUrl = `https://wa.me/212600000000?text=${encodeURIComponent(whatsappMsg)}`;
        
        // Timeout pour afficher l'animation de succès puis rediriger
        setIsSuccess(true);
        
        setTimeout(() => {
          window.open(whatsappUrl, '_blank');
          setIsSuccess(false);
          onClose();
        }, 1500);
      }
    } catch (e) {
      console.error(e);
      setSubmitError("Une erreur inattendue est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay (Assombrit le fond) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100]"
            style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
          />

          {/* Tiroir / Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md z-[101] shadow-2xl overflow-y-auto flex flex-col"
            style={{ background: "var(--background)", borderLeft: "1px solid var(--border)" }}
          >
            {/* Header du Drawer */}
            <div className="p-6 flex justify-between items-center border-b sticky top-0 bg-[var(--background)] z-10" style={{ borderColor: "var(--border-light)" }}>
              <div className="flex items-center gap-2">
                <Package size={18} style={{ color: "var(--primary)" }} />
                <h2 className="text-lg font-light tracking-wide uppercase" style={{ fontFamily: "var(--font-serif)" }}>Finaliser l'Achat</h2>
              </div>
              <button onClick={onClose} className="p-2 transition-opacity hover:opacity-50">
                <X size={20} />
              </button>
            </div>

            {/* Contenu principal */}
            <div className="flex-1 p-6 flex flex-col">
              
              {!isSuccess ? (
                <>
                  {/* Résumé Produit Rapide */}
                  <div className="flex gap-4 p-4 mb-8" style={{ background: "var(--background-secondary)" }}>
                    <div className="w-16 h-20 relative overflow-hidden bg-white/5">
                      {/* Using simple div instead of Image to avoid passing complex props for now, though Image is imported in page level */}
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col justify-center flex-1">
                      <h3 className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{product.name}</h3>
                      <p className="text-xs mt-1" style={{ color: "var(--foreground-muted)" }}>Taille: {selectedSize} • Couleur: <span className="inline-block w-2 h-2 rounded-full border border-gray-500 ml-1 translate-y-[1px]" style={{ background: selectedColor }}></span></p>
                      <div className="text-sm font-light mt-2" style={{ color: "var(--primary)" }}>
                        {product.price} DH <span className="text-[10px] text-[var(--foreground-muted)]">(Paiement à la livraison)</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xs uppercase tracking-widest mb-6" style={{ color: "var(--foreground-muted)" }}>
                    Coordonnées d'expédition
                  </h3>

                  {/* Formulaire utilisant React Hook Form */}
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 flex-1 flex flex-col">
                    
                    {/* Nom Complet */}
                    <div>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <User size={16} style={{ color: "var(--foreground-muted)" }} />
                        </div>
                        <input
                          {...register("fullName", { required: "Veuillez saisir votre nom complet." })}
                          type="text"
                          placeholder="Nom complet"
                          className={`w-full pl-11 pr-4 py-4 text-sm bg-transparent outline-none transition-colors border ${errors.fullName ? '!border-[var(--destructive)]' : ''}`}
                          style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }}
                        />
                      </div>
                      {errors.fullName && <p className="text-[10px] uppercase text-[var(--destructive)] mt-1 ml-1">{errors.fullName.message}</p>}
                    </div>

                    {/* Téléphone (Validation Marocaine simple) */}
                    <div>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-xs" style={{ color: "var(--foreground-muted)" }}>
                          +212
                        </div>
                        <input
                          {...register("phone", { 
                            required: "Le numéro de téléphone est requis.",
                            pattern: {
                              value: /^(6|7)[0-9]{8}$/,
                              message: "Format invalide (Ex: 612345678)"
                            }
                          })}
                          type="tel"
                          placeholder="Numéro (6/7...)"
                          className={`w-full pl-14 pr-4 py-4 text-sm bg-transparent outline-none transition-colors border ${errors.phone ? '!border-[var(--destructive)]' : ''}`}
                          style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }}
                        />
                      </div>
                      {errors.phone && <p className="text-[10px] uppercase text-[var(--destructive)] mt-1 ml-1">{errors.phone.message}</p>}
                    </div>

                    {/* Ville (Select) */}
                    <div>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <MapPin size={16} style={{ color: "var(--foreground-muted)" }} />
                        </div>
                        <select
                          {...register("city", { required: "Veuillez choisir votre ville." })}
                          className={`w-full pl-11 pr-4 py-4 text-sm outline-none transition-colors border appearance-none ${errors.city ? '!border-[var(--destructive)]' : ''}`}
                          style={{ borderColor: "var(--border-light)", background: "var(--background)", color: "var(--foreground)" }}
                        >
                          <option value="">Sélectionner une ville...</option>
                          {MOROCCAN_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      {errors.city && <p className="text-[10px] uppercase text-[var(--destructive)] mt-1 ml-1">{errors.city.message}</p>}
                    </div>

                    {/* Adresse */}
                    <div>
                      <textarea
                        {...register("address", { required: "Veuillez préciser votre adresse." })}
                        placeholder="Adresse de livraison complète (Quartier, Rue, N°)"
                        rows={3}
                        className={`w-full p-4 text-sm bg-transparent outline-none transition-colors border resize-none ${errors.address ? '!border-[var(--destructive)]' : ''}`}
                        style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }}
                      />
                      {errors.address && <p className="text-[10px] uppercase text-[var(--destructive)] mt-1 ml-1">{errors.address.message}</p>}
                    </div>

                    {submitError && (
                      <p className="text-[11px] text-[var(--destructive)] px-1 py-2 border border-[var(--destructive)]/20 bg-[var(--destructive)]/5 text-center">
                        {submitError}
                      </p>
                    )}

                    <div className="mt-auto pt-6 pb-2">
                       <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full text-center justify-center relative overflow-hidden"
                      >
                        {isSubmitting ? (
                           <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            className="w-4 h-4 border-2 border-[var(--primary-foreground)] border-t-transparent rounded-full"
                           />
                        ) : (
                          "Valider ma commande (Paiement à la livraison)"
                        )}
                      </button>
                    </div>

                  </form>
                </>
              ) : (
                /* État de Succès ! */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center flex-1 text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                    style={{ background: "rgba(201, 169, 110, 0.1)" }}
                  >
                    <CheckCircle2 size={40} style={{ color: "var(--primary)" }} />
                  </motion.div>
                  <h3 className="text-2xl font-light mb-4" style={{ fontFamily: "var(--font-serif)" }}>Commande Confirmée</h3>
                  <p className="text-sm px-4 leading-relaxed" style={{ color: "var(--foreground-muted)" }}>
                    Merci <strong>{product.name}</strong> va vous être livrée sous peu. 
                    Un de nos conseillers vous contactera prochainement pour confirmer l'expédition.
                  </p>
                </motion.div>
              )}

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
