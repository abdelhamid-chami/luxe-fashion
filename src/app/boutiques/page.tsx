import InfoLayout from "@/components/InfoLayout";

export default function BoutiquesPage() {
  return (
    <InfoLayout title="Nos Boutiques" subtitle="Assistance">
      <h2 className="text-2xl font-light mb-6 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
        Trouver une boutique LUXE
      </h2>
      <p className="mb-10">
        Découvrez nos collections dans l'ambiance épurée et luxueuse de nos espaces de vente. 
        Nos conseillers se feront un plaisir de vous y accueillir.
      </p>

      <div className="space-y-12">
        <div className="pb-8 border-b" style={{ borderColor: "var(--border-light)" }}>
          <h3 className="text-xl font-medium mb-4 text-[var(--foreground)]">LUXE Flagship - Casablanca</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="mb-1 text-sm font-medium">Adresse</p>
              <p className="text-sm">Quartier Racine, Rue des Créateurs</p>
              <p className="text-sm">20000 Casablanca, Maroc</p>
              
              <p className="mt-4 mb-1 text-sm font-medium">Téléphone</p>
              <p className="text-sm">+212 5 22 00 00 00</p>
            </div>
            <div>
              <p className="mb-1 text-sm font-medium">Horaires d'ouverture</p>
              <p className="text-sm">Lundi - Samedi : 10h00 - 20h00</p>
              <p className="text-sm">Dimanche : Sur rendez-vous uniquement</p>
            </div>
          </div>
        </div>

        <div className="pb-8 border-b" style={{ borderColor: "var(--border-light)" }}>
          <h3 className="text-xl font-medium mb-4 text-[var(--foreground)]">LUXE - Rabat</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="mb-1 text-sm font-medium">Adresse</p>
              <p className="text-sm">Agdal, Avenue des Nations Unies</p>
              <p className="text-sm">10000 Rabat, Maroc</p>
              
              <p className="mt-4 mb-1 text-sm font-medium">Téléphone</p>
              <p className="text-sm">+212 5 37 00 00 00</p>
            </div>
            <div>
              <p className="mb-1 text-sm font-medium">Horaires d'ouverture</p>
              <p className="text-sm">Lundi - Samedi : 10h00 - 19h30</p>
              <p className="text-sm">Dimanche : Fermé</p>
            </div>
          </div>
        </div>
      </div>
    </InfoLayout>
  );
}
