import PageHeader from "@/components/PageHeader";
import FilteredProductGrid from "@/components/FilteredProductGrid";
import { getProducts } from "@/app/actions/product";
import { Product } from "@/lib/data";

export default async function PromotionsPage() {
  const { data } = await getProducts();
  const promoProducts = (data as any[]).filter(p => p.isOnSale || p.is_on_sale);

  return (
    <div className="flex flex-col w-full pb-24">
      <PageHeader
        title="Promotions"
        subtitle="Offres Exclusives"
        description="Profitez de réductions exceptionnelles sur une sélection de pièces de nos collections précédentes."
      />

      <div className="px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto w-full">

        {/* Promo stats bar */}
        {promoProducts.length > 0 && (
          <div className="flex flex-wrap gap-6 mb-12 py-6 border-y" style={{ borderColor: "var(--border-light)" }}>
            <div>
              <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "var(--foreground-muted)" }}>Pièces en promo</p>
              <p className="text-2xl font-light" style={{ fontFamily: "var(--font-serif)" }}>{promoProducts.length}</p>
            </div>
            <div className="w-[1px] self-stretch" style={{ background: "var(--border-light)" }} />
            <div>
              <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "var(--foreground-muted)" }}>Réduction max</p>
              <p className="text-2xl font-light" style={{ fontFamily: "var(--font-serif)", color: "var(--destructive)" }}>
                −{Math.max(...promoProducts.map(p => Number(p.promo_percentage ?? p.promoPercentage ?? 0)))}%
              </p>
            </div>
            <div className="w-[1px] self-stretch" style={{ background: "var(--border-light)" }} />
            <div>
              <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "var(--foreground-muted)" }}>Livraison</p>
              <p className="text-sm font-medium">Gratuite dès 500 DH</p>
            </div>
          </div>
        )}

        {promoProducts.length === 0 ? (
          <div className="py-32 text-center">
            <p className="text-lg font-light mb-2" style={{ fontFamily: "var(--font-serif)", color: "var(--foreground-muted)" }}>
              Aucune promotion en cours
            </p>
            <p className="text-sm" style={{ color: "var(--foreground-muted)" }}>
              Revenez bientôt pour découvrir nos prochaines offres.
            </p>
          </div>
        ) : (
          <FilteredProductGrid products={promoProducts} showCategoryFilter />
        )}
      </div>
    </div>
  );
}
