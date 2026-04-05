import PageHeader from "@/components/PageHeader";

export default function ConfidentialitePage() {
  return (
    <div className="flex flex-col w-full pb-24">
      <PageHeader title="Politique de Confidentialité" subtitle="Informations" />
      <div className="max-w-[800px] mx-auto px-6 w-full text-sm leading-relaxed" style={{ color: "var(--foreground-muted)" }}>
        <p className="mb-8">
          La Maison LUXE s'engage à protéger la vie privée de ses clients et utilisateurs. La présente politique 
          détaille la façon dont nous collectons, utilisons et protégeons vos données personnelles dans le respect 
          de la loi n°09-08 relative à la protection des personnes physiques à l'égard du traitement des données 
          à caractère personnel (Maroc).
        </p>

        <h2 className="text-xl font-light mt-8 mb-4 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>1. Données collectées</h2>
        <p className="mb-6">
          Nous pouvons collecter : votre nom, prénom, adresse e-mail, numéros de téléphone, adresse postale 
          (livraison/facturation), historique de commandes, et données de navigation.
        </p>

        <h2 className="text-xl font-light mt-8 mb-4 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>2. Finalité du traitement</h2>
        <p className="mb-6">
          Ces données sont nécessaires au traitement de vos commandes, à la gestion du service client, 
          à l'envoi de communications personnalisées (si vous y avez consenti) et à l'amélioration de 
          votre expérience sur notre Site.
        </p>

        <h2 className="text-xl font-light mt-8 mb-4 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>3. Droits des utilisateurs</h2>
        <p className="mb-6">
          Conformément à la législation, vous disposez d'un droit d'accès, de rectification, de 
          suppression et d'opposition sur vos données. Vous pouvez exercer ce droit en nous écrivant à : 
          <a href="mailto:privacy@luxe.ma" className="text-[var(--primary)] hover:underline ml-1">privacy@luxe.ma</a>.
        </p>
      </div>
    </div>
  );
}
