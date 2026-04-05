"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import PageHeader from "./PageHeader";

const sidebarLinks = [
  { label: "Guide des tailles", href: "/tailles" },
  { label: "Livraison", href: "/livraison" },
  { label: "Retours & Échanges", href: "/retours" },
  { label: "FAQ", href: "/faq" },
  { label: "Contactez-nous", href: "/contact" },
  { label: "Boutiques", href: "/boutiques" },
];

export default function InfoLayout({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col w-full pb-24">
      <PageHeader title={title} subtitle={subtitle} />
      
      <div className="px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto w-full">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <nav className="flex flex-col gap-4 sticky top-32">
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 text-[var(--primary)]">
                Besoin d'aide ?
              </h3>
              {sidebarLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm tracking-wide transition-colors duration-300"
                    style={{
                      color: isActive ? "var(--foreground)" : "var(--foreground-muted)",
                      fontWeight: isActive ? 500 : 300,
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </aside>

          <main className="flex-1 max-w-3xl">
            <div className="space-y-6 text-sm md:text-base leading-relaxed" style={{ color: "var(--foreground-muted)" }}>
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
