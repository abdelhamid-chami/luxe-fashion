import InfoLayout from "@/components/InfoLayout";

const sidebarLinks = [
  { label: "Notre Histoire", href: "/maison" },
  { label: "Engagements", href: "/engagements" },
  { label: "Carrières", href: "/carrieres" },
  { label: "Presse", href: "/presse" },
];

// Reusable InfoLayout override for Maison section
export function MaisonLayout({ children, title, subtitle }: { children: React.ReactNode, title: string, subtitle: string }) {
  return (
    <div className="flex flex-col w-full pb-24">
      <div className="pt-32 md:pt-40 pb-16 md:pb-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-[1600px] mx-auto text-center flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[1px]" style={{ background: "var(--primary)" }} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: "var(--primary)" }}>{subtitle}</span>
            <div className="w-8 h-[1px]" style={{ background: "var(--primary)" }} />
          </div>
          <h1 className="text-4xl md:text-6xl font-light mb-6 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>{title}</h1>
        </div>
      </div>
      
      <div className="px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto w-full">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          <aside className="w-full md:w-64 flex-shrink-0">
            <nav className="flex flex-col gap-4 sticky top-32">
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 text-[var(--primary)]">La Maison</h3>
              {sidebarLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm tracking-wide transition-colors duration-300" style={{ color: "var(--foreground-muted)", fontWeight: 300 }}>
                  {link.label}
                </a>
              ))}
            </nav>
          </aside>
          <main className="flex-1 max-w-3xl">
            <div className="space-y-6 text-sm md:text-base leading-relaxed" style={{ color: "var(--foreground-muted)" }}>
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default function EngagementsPage() {
  return (
    <MaisonLayout title="Nos Engagements" subtitle="La Maison LUXE">
      <h2 className="text-2xl font-light mb-6 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>Vers une mode responsable</h2>
      <p>
        La durabilité n'est pas une simple tendance pour la Maison LUXE, c'est un retour aux sources. 
        L'artisanat marocain repose historiquement sur le respect du temps, de la matière et de l'humain.
      </p>
      
      <div className="mt-10 space-y-8">
        <div>
          <h3 className="text-lg font-medium mb-3 text-[var(--foreground)]">Production Locale et Éthique</h3>
          <p>
            85% de nos collections sont dessinées et confectionnées au Maroc. Nous travaillons avec des ateliers 
            à taille humaine, garantissant d'excellentes conditions de travail et une rémunération juste pour 
            les couturiers et artisans.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-medium mb-3 text-[var(--foreground)]">Matières Premières Vertueuses</h3>
          <p>
            Nous privilégions les fibres naturelles (lin, coton biologique, soie, laine vierge). 
            À partir de 2026, 100% de notre coton sera certifié GOTS ou issu de l'agriculture régénératrice.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-medium mb-3 text-[var(--foreground)]">Zéro Déchet</h3>
          <p>
            Nous optimisons nos plans de coupe pour limiter les chutes de tissu. Les chutes inévitables sont 
            réutilisées pour créer notre ligne de petits accessoires ou données à des coopératives de femmes 
            qui tissent des tapis traditionnels (Boucherouite).
          </p>
        </div>
      </div>
    </MaisonLayout>
  );
}
