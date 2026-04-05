import { MaisonLayout } from "@/app/engagements/page";
import { ArrowUpRight } from "lucide-react";

export default function PressePage() {
  const articles = [
    { source: "Vogue Arabia", title: "LUXE : Le renouveau du minimalisme marocain", date: "Février 2026" },
    { source: "L'Officiel Maroc", title: "Comment LUXE redéfinit l'élégance avec sa nouvelle collection", date: "Décembre 2025" },
    { source: "Harper's Bazaar", title: "The North African Brands to Watch in 2026", date: "Novembre 2025" },
  ];

  return (
    <MaisonLayout title="Espace Presse" subtitle="Actualités">
      <h2 className="text-2xl font-light mb-6 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
        LUXE dans les médias
      </h2>
      <p className="mb-10">
        Découvrez les articles, mentions et interviews concernant notre Maison dans la presse 
        spécialisée mode et lifestyle, nationale et internationale.
      </p>
      
      <div className="space-y-6">
        {articles.map((article, idx) => (
          <a key={idx} href="#" className="group block p-8 border transition-all duration-500 hover:bg-[var(--background-elevated)]" style={{ borderColor: "var(--border-light)" }}>
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--primary)" }}>{article.source}</span>
              <span className="text-xs">{article.date}</span>
            </div>
            <div className="flex justify-between items-end gap-4">
              <h3 className="text-lg md:text-xl font-light text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>"{article.title}"</h3>
              <ArrowUpRight size={18} className="text-[var(--primary)]" />
            </div>
          </a>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t" style={{ borderColor: "var(--border-light)" }}>
        <h3 className="text-lg font-medium mb-2 text-[var(--foreground)]">Contact Relations Publiques</h3>
        <p className="text-sm">Pour toute demande d'interview, prêt presse ou visuels Haute Résolution :</p>
        <a href="mailto:presse@luxe.ma" className="inline-block mt-4 text-sm tracking-wide transition-colors hover:text-[var(--primary)]" style={{ color: "var(--foreground)" }}>
          presse@luxe.ma
        </a>
      </div>
    </MaisonLayout>
  );
}
