import { MaisonLayout } from "@/app/engagements/page";
import { ArrowRight } from "lucide-react";

export default function CarrieresPage() {
  const jobs = [
    { title: "Modéliste Senior", type: "CDI", location: "Ateliers Casablanca" },
    { title: "Assistant(e) E-commerce", type: "CDI", location: "Siège Rabat" },
    { title: "Conseiller(ère) de Vente", type: "CDI / Temps partiel", location: "Boutique Marrakech" },
  ];

  return (
    <MaisonLayout title="Rejoindre LUXE" subtitle="Carrières">
      <h2 className="text-2xl font-light mb-6 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
        Façonnez l'élégance de demain
      </h2>
      <p className="mb-10">
        Rejoindre la Maison LUXE, c'est intégrer une équipe passionnée par l'art floral, 
        le design minimaliste et le savoir-faire marocain. Nous recherchons des talents 
        créatifs, rigoureux et portés par l'excellence.
      </p>
      
      <h3 className="text-xl font-medium mb-6 text-[var(--foreground)] border-b pb-4" style={{ borderColor: "var(--border-light)" }}>
        Nos Offres Actuelles
      </h3>
      
      <div className="space-y-4">
        {jobs.length > 0 ? jobs.map((job, idx) => (
          <div key={idx} className="group p-6 border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors hover:bg-[var(--background-elevated)] cursor-pointer" style={{ borderColor: "var(--border-light)" }}>
            <div>
              <h4 className="text-lg font-medium text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">{job.title}</h4>
              <p className="text-xs uppercase tracking-wider mt-2">{job.type} • {job.location}</p>
            </div>
            <ArrowRight size={18} className="text-[var(--primary)] opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
          </div>
        )) : (
          <p>Aucune offre pour le moment, mais n'hésitez pas à nous envoyer une candidature spontanée.</p>
        )}
      </div>

      <div className="mt-12 text-center p-8 bg-[var(--background-secondary)]">
        <p className="mb-4 text-sm">Candidature spontanée</p>
        <a href="mailto:carrieres@luxe.ma" className="btn-secondary">
          Envoyer un CV
        </a>
      </div>
    </MaisonLayout>
  );
}
