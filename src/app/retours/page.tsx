import InfoLayout from "@/components/InfoLayout";

export default function RetoursPage() {
  return (
    <InfoLayout title="Retours & Échanges" subtitle="Assistance">
      <h2 className="text-2xl font-light mb-6 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
        Politique de retours
      </h2>
      <p>
        Nous souhaitons que vous soyez entièrement satisfait de votre commande. 
        Si une pièce ne vous convient pas, vous disposez d'un délai de <strong>30 jours</strong> suivant 
        la réception de votre commande pour effectuer un retour ou un échange.
      </p>

      <h3 className="text-xl font-light mt-10 mb-4 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
        Conditions de retour
      </h3>
      <ul className="list-disc pl-5 space-y-3">
        <li>Les articles doivent être non portés, non lavés et non altérés.</li>
        <li>Toutes les étiquettes d'origine et scellés de sécurité doivent être intacts et attachés.</li>
        <li>Les chaussures de doivent présenter aucune trace d'usure sur les semelles.</li>
      </ul>

      <h3 className="text-xl font-light mt-10 mb-4 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
        Comment effectuer un retour ?
      </h3>
      <ol className="list-decimal pl-5 space-y-3">
        <li>Connectez-vous à votre compte LUXE et accédez à l'onglet "Mes Commandes".</li>
        <li>Sélectionnez les articles à retourner et le motif du retour.</li>
        <li>Imprimez l'étiquette de retour prépayée reçue par email.</li>
        <li>Placez les articles dans leur emballage d'origine et collez l'étiquette.</li>
        <li>Déposez votre colis dans le point relais le plus proche ou planifiez une collecte.</li>
      </ol>

      <div className="mt-10 p-6" style={{ background: "rgba(225, 76, 60, 0.05)", borderLeft: "2px solid var(--destructive)" }}>
        <p className="text-sm">
          <strong>Veuillez noter :</strong> Les pièces sur mesure et les articles personnalisés ne sont ni repris ni échangés.
        </p>
      </div>
    </InfoLayout>
  );
}
