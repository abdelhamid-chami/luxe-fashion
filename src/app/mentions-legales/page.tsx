import PageHeader from "@/components/PageHeader";

export default function MentionsLegalesPage() {
  return (
    <div className="flex flex-col w-full pb-24">
      <PageHeader title="Mentions Légales" subtitle="Informations" />
      <div className="max-w-[800px] mx-auto px-6 w-full text-sm leading-relaxed" style={{ color: "var(--foreground-muted)" }}>
        <h2 className="text-xl font-light mt-8 mb-4 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>1. Éditeur du site</h2>
        <p className="mb-4">
          Le présent site, accessible à l'URL www.luxe.ma (le "Site"), est édité par la société LUXE MOROCCO SARL, 
          société à responsabilité limitée au capital de 100 000 MAD, inscrite au Registre du Commerce de Casablanca 
          sous le numéro RC 123456.
        </p>
        <p className="mb-6">Siège social : Quartier Racine, 20000 Casablanca, Maroc.<br/>Téléphone : +212 5 22 00 00 00<br/>Email : contact@luxe.ma</p>

        <h2 className="text-xl font-light mt-8 mb-4 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>2. Hébergement</h2>
        <p className="mb-6">
          Le Site est hébergé par Vercel Inc., domicilié 340 S Lemon Ave #4133 Walnut, CA 91789, USA.
        </p>

        <h2 className="text-xl font-light mt-8 mb-4 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>3. Propriété intellectuelle</h2>
        <p className="mb-6">
          Le Site et l'ensemble des éléments qui le composent (textes, images, photographies, illustrations, 
          logos, vidéos) sont la propriété exclusive de LUXE ou ont fait l'objet d'une autorisation préalable 
          d'utilisation. Toute reproduction, représentation, modification ou adaptation, partielle ou totale, 
          sans l'autorisation écrite et préalable de LUXE est strictement interdite.
        </p>
      </div>
    </div>
  );
}
