"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";

const LINKS = {
  shop: [
    { label: "Nouveautés",  href: "/nouveautes" },
    { label: "Femme",       href: "/femme" },
    { label: "Homme",       href: "/homme" },
    { label: "Accessoires", href: "/accessoires" },
    { label: "Promotions",  href: "/promotions" },
  ],
  help: [
    { label: "Guide des tailles",  href: "/tailles" },
    { label: "Livraison",          href: "/livraison" },
    { label: "Retours & Échanges", href: "/retours" },
    { label: "FAQ",                href: "/faq" },
    { label: "Contactez-nous",     href: "/contact" },
  ],
  info: [
    { label: "Nos Boutiques",    href: "/boutiques" },
    { label: "Nos Engagements",  href: "/engagements" },
    { label: "Presse",           href: "/presse" },
    { label: "Carrières",        href: "/carrieres" },
  ],
};

export default function Footer() {
  return (
    <footer style={{ background: "var(--background-secondary)", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24">

        {/* ── TOP: WhatsApp CTA banner ── */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] mb-1" style={{ color: "var(--foreground)" }}>
              Besoin d'aide ? Contactez-nous sur WhatsApp
            </p>
            <p className="text-xs" style={{ color: "var(--foreground-muted)" }}>
              Nos conseillers vous répondent 7j/7, de 9h à 21h.
            </p>
          </div>
          <a
            href="https://wa.me/212600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all shrink-0"
            style={{ background: "#25D366", color: "#fff" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp — +212 6 00 00 00 00
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* ── MAIN GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pt-14 pb-12">

          {/* Brand column — spans 2 */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-5">
              <span className="text-2xl tracking-[0.45em] font-light" style={{ fontFamily: "var(--font-serif)", color: "var(--foreground)" }}>
                LUXE
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mb-8 font-light" style={{ color: "var(--foreground-muted)" }}>
              L'élégance intemporelle redéfinie — des créations exclusives alliant savoir-faire artisanal et modernité du Maroc.
            </p>
            <div className="space-y-3">
              {[
                { icon: Phone, text: "+212 6 00 00 00 00", href: "tel:+212600000000" },
                { icon: Mail,  text: "contact@luxe.ma",   href: "mailto:contact@luxe.ma" },
                { icon: MapPin, text: "Casablanca, Maroc", href: null },
              ].map(({ icon: Icon, text, href }) =>
                href ? (
                  <a key={text} href={href} className="flex items-center gap-3 text-xs tracking-wide transition-colors hover:text-[var(--accent)]" style={{ color: "var(--foreground-muted)" }}>
                    <Icon size={13} strokeWidth={1.5} /> {text}
                  </a>
                ) : (
                  <div key={text} className="flex items-center gap-3 text-xs tracking-wide" style={{ color: "var(--foreground-muted)" }}>
                    <Icon size={13} strokeWidth={1.5} /> {text}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Boutique */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.28em] mb-6" style={{ color: "var(--foreground)" }}>
              Boutique
            </h4>
            <ul className="space-y-3.5">
              {LINKS.shop.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[13px] font-light tracking-wide transition-colors hover:text-[var(--accent)]" style={{ color: "var(--foreground-muted)" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Aide */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.28em] mb-6" style={{ color: "var(--foreground)" }}>
              Aide
            </h4>
            <ul className="space-y-3.5">
              {LINKS.help.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[13px] font-light tracking-wide transition-colors hover:text-[var(--accent)]" style={{ color: "var(--foreground-muted)" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* LUXE */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.28em] mb-6" style={{ color: "var(--foreground)" }}>
              La Marque
            </h4>
            <ul className="space-y-3.5">
              {LINKS.info.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[13px] font-light tracking-wide transition-colors hover:text-[var(--accent)]" style={{ color: "var(--foreground-muted)" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social */}
            <div className="mt-8 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center border transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border)", color: "var(--foreground-muted)" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 flex items-center justify-center border transition-all hover:border-[#25D366] hover:text-[#25D366]"
                style={{ borderColor: "var(--border)", color: "var(--foreground-muted)" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="border-t py-6 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "var(--border)" }}>
          <p className="text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--foreground-muted)" }}>
            © {new Date().getFullYear()} LUXE. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {[["Mentions Légales", "/mentions-legales"], ["Confidentialité", "/confidentialite"]].map(([l, h]) => (
              <Link key={h} href={h} className="text-[10px] tracking-[0.15em] uppercase transition-colors hover:text-[var(--accent)]" style={{ color: "var(--foreground-muted)" }}>
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
