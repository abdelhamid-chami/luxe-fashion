import InfoLayout from "@/components/InfoLayout";

export default function TaillesPage() {
  return (
    <InfoLayout title="Guide des Tailles" subtitle="Assistance">
      <h2 className="text-2xl font-light mb-6 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
        Trouvez votre taille idéale
      </h2>
      <p>
        Chez LUXE, nous apportons un soin particulier à la coupe de nos vêtements.
        La plupart de nos pièces sont conçues pour offrir une silhouette fluide et 
        structurée. Si vous hésitez entre deux tailles, nous vous conseillons de 
        choisir la taille supérieure pour un tombé plus décontracté.
      </p>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b" style={{ borderColor: "var(--border-light)" }}>
              <th className="py-4 font-medium text-[var(--foreground)]">Taille LUXE</th>
              <th className="py-4 font-medium text-[var(--foreground)]">Standard FR</th>
              <th className="py-4 font-medium text-[var(--foreground)]">Poitrine (cm)</th>
              <th className="py-4 font-medium text-[var(--foreground)]">Taille (cm)</th>
              <th className="py-4 font-medium text-[var(--foreground)]">Bassin (cm)</th>
            </tr>
          </thead>
          <tbody>
            {[
              { luxe: "XS", fr: "34", p: "82-86", t: "62-66", b: "88-92" },
              { luxe: "S", fr: "36", p: "86-90", t: "66-70", b: "92-96" },
              { luxe: "M", fr: "38", p: "90-94", t: "70-74", b: "96-100" },
              { luxe: "L", fr: "40", p: "94-98", t: "74-78", b: "100-104" },
              { luxe: "XL", fr: "42", p: "98-102", t: "78-82", b: "104-108" },
            ].map((row) => (
              <tr key={row.luxe} className="border-b" style={{ borderColor: "var(--border-light)" }}>
                <td className="py-4">{row.luxe}</td>
                <td className="py-4">{row.fr}</td>
                <td className="py-4">{row.p}</td>
                <td className="py-4">{row.t}</td>
                <td className="py-4">{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 p-6" style={{ background: "var(--background-elevated)", borderLeft: "2px solid var(--primary)" }}>
        <h3 className="text-lg font-medium mb-2 text-[var(--foreground)]">Service Sur Mesure</h3>
        <p className="text-sm">
          Pour nos pièces Haute Couture et Caftans, nous proposons un service de prise de mesures en boutique ou par consultation vidéo.
        </p>
      </div>
    </InfoLayout>
  );
}
