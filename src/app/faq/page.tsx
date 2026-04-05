import InfoLayout from "@/components/InfoLayout";

export default function FAQPage() {
  const faqs = [
    {
      q: "Quels sont les délais de livraison ?",
      a: "Nous livrons généralement en 2 à 4 jours ouvrables partout au Maroc via notre partenaire logistique. Pour une livraison express à Casablanca et Rabat, toute commande passée avant 14h est livrée le jour même."
    },
    {
      q: "Comment puis-je suivre ma commande ?",
      a: "Dès que votre commande est expédiée, vous recevrez un email contenant un numéro de suivi ainsi qu'un lien vous permettant de suivre l'acheminement de votre colis en temps réel."
    },
    {
      q: "Vos pièces sont-elles fabriquées au Maroc ?",
      a: "Oui, la grande majorité de nos collections sont dessinées et confectionnées dans nos ateliers partenaires à Casablanca et à Fès, garantissant un savoir-faire artisanal de haute qualité et une mode éthique."
    },
    {
      q: "Proposez-vous un service de retouche ?",
      a: "Absolument. Nos clients peuvent bénéficier de retouches simples (ourlets, ajustements) gratuites en boutique dans les 30 jours suivant l'achat, sous présentation de la facture."
    }
  ];

  return (
    <InfoLayout title="FAQ" subtitle="Assistance">
      <h2 className="text-2xl font-light mb-8 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
        Questions Fréquemment Posées
      </h2>

      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <div key={index} className="pb-6 border-b" style={{ borderColor: "var(--border-light)" }}>
            <h3 className="text-lg font-medium mb-3 text-[var(--foreground)]">
              {faq.q}
            </h3>
            <p className="text-sm">
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center p-8 border" style={{ borderColor: "var(--border-light)" }}>
        <p className="mb-4">Vous n'avez pas trouvé votre réponse ?</p>
        <a href="/contact" className="btn-secondary">
          Contactez-nous
        </a>
      </div>
    </InfoLayout>
  );
}
