"use client";

import { loginAdmin } from "@/app/actions/auth";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsPending(true);
    setError("");
    const result = await loginAdmin(formData);
    if (result?.error) {
      setError(result.error);
    }
    setIsPending(false);
  }

  return (
    <div className="min-h-screen bg-[var(--background)] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 border bg-[var(--background-secondary)]" 
        style={{ borderColor: "var(--border-light)" }}
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full mb-4">
            <ShieldAlert size={24} />
          </div>
          <h1 className="text-2xl font-light tracking-wide mb-2" style={{ fontFamily: "var(--font-serif)" }}>
            Accès Réservé
          </h1>
          <p className="text-sm text-[var(--foreground-muted)]">
            Veuillez entrer le mot de passe administrateur
          </p>
        </div>

        <form action={handleSubmit} className="space-y-6">
          <div>
            <input 
              required
              name="password"
              type="password"
              placeholder="Mot de passe"
              className="w-full p-4 bg-transparent border text-center text-lg tracking-[0.5em] focus:border-[var(--primary)] outline-none transition-colors"
              style={{ borderColor: "var(--border-light)" }}
              autoFocus
            />
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-[var(--destructive)] text-center font-medium uppercase tracking-widest"
            >
              {error}
            </motion.p>
          )}

          <button 
            type="submit" 
            disabled={isPending}
            className="btn-primary w-full py-4 justify-center flex items-center gap-2 group"
          >
            {isPending ? "Vérification..." : "Se connecter"}
            {!isPending && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
            LUXE &bull; SYSTÈME DE CONTRÔLE
          </p>
        </div>
      </motion.div>
    </div>
  );
}
