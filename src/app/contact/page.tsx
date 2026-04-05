import InfoLayout from "@/components/InfoLayout";

export default function ContactPage() {
  return (
    <InfoLayout title="Nous Contacter" subtitle="Assistance">
      <h2 className="text-2xl font-light mb-6 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
        Comment pouvons-nous vous aider ?
      </h2>
      <p className="mb-10">
        Notre service client est à votre disposition pour vous conseiller sur nos collections, 
        le suivi de vos commandes ou toute autre demande.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="p-8 border" style={{ borderColor: "var(--border-light)" }}>
          <h3 className="text-lg font-medium mb-2 text-[var(--foreground)]">WhatsApp</h3>
          <p className="text-sm mb-4">Pour une réponse instantanée, contactez-nous via WhatsApp.</p>
          <p className="text-sm font-medium mb-4">Lun-Dim : 9h00 - 20h00</p>
          <a href="https://wa.me/212600000000" className="btn-secondary w-full text-center justify-center">
            Message WhatsApp
          </a>
        </div>

        <div className="p-8 border" style={{ borderColor: "var(--border-light)" }}>
          <h3 className="text-lg font-medium mb-2 text-[var(--foreground)]">Email</h3>
          <p className="text-sm mb-4">Écrivez-nous, nous vous répondrons sous 24h.</p>
          <p className="text-sm font-medium mb-4">contact@luxe.ma</p>
          <a href="mailto:contact@luxe.ma" className="btn-secondary w-full text-center justify-center">
            Envoyer un email
          </a>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-xl font-light mb-6 text-[var(--foreground)]" style={{ fontFamily: "var(--font-serif)" }}>
          Envoyez-nous un message
        </h3>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: "var(--foreground-muted)" }}>Nom</label>
              <input type="text" className="w-full p-4 bg-transparent border outline-none" style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }} />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: "var(--foreground-muted)" }}>Prénom</label>
              <input type="text" className="w-full p-4 bg-transparent border outline-none" style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }} />
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: "var(--foreground-muted)" }}>Email</label>
            <input type="email" className="w-full p-4 bg-transparent border outline-none" style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }} />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: "var(--foreground-muted)" }}>Message</label>
            <textarea rows={5} className="w-full p-4 bg-transparent border outline-none resize-none" style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }}></textarea>
          </div>
          <button type="button" className="btn-primary mt-4">
            Envoyer le message
          </button>
        </form>
      </div>
    </InfoLayout>
  );
}
