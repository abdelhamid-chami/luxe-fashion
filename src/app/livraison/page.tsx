import InfoLayout from "@/components/InfoLayout";

export default function LivraisonPage() {
  return (
    <InfoLayout title="Livraison" subtitle="Assistance">
      <h2 className="text-2xl font-light mb-6 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
        Options d'expédition
      </h2>
      <p>
        Toutes nos commandes sont préparées avec le plus grand soin dans nos ateliers à Casablanca 
        et expédiées dans un emballage signature LUXE, idéal pour offrir.
      </p>

      <div className="mt-8 space-y-8">
        <div>
          <h3 className="text-lg font-medium mb-2 text-[var(--foreground)]">Livraison Standard (Maroc)</h3>
          <p className="mb-2">Offerte pour toute commande supérieure à 500 DH.</p>
          <p>Délai de livraison : 2 à 4 jours ouvrables.</p>
          <p>Prix pour les commandes inférieures : 40 DH.</p>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-2 text-[var(--foreground)]">Livraison Express (Casa / Rabat)</h3>
          <p className="mb-2">Livraison le jour même pour toute commande passée avant 14h.</p>
          <p>Prix : 70 DH.</p>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-2 text-[var(--foreground)]">Livraison Internationale</h3>
          <p className="mb-2">Nous livrons partout dans le monde via DHL Express.</p>
          <p>Délai de livraison : 3 à 7 jours ouvrables selon la destination.</p>
          <p>Frais calculés lors de la validation du panier.</p>
        </div>
      </div>
    </InfoLayout>
  );
}
