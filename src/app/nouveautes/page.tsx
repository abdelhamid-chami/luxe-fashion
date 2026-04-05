import PageHeader from "@/components/PageHeader";
import FilteredProductGrid from "@/components/FilteredProductGrid";
import { getProducts } from "@/app/actions/product";

export default async function NouveautesPage() {
  const { data } = await getProducts();
  const newProducts = (data as any[]).filter(p => p.isNew || p.is_new);
  return (
    <div className="flex flex-col w-full pb-24">
      <PageHeader
        title="Nouveautés"
        subtitle="Dernières Créations"
        description="Découvrez les dernières pièces de notre collection. L'alliance parfaite entre tendances contemporaines et héritage intemporel."
      />
      <div className="px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto w-full">
        <FilteredProductGrid products={newProducts} showCategoryFilter />
      </div>
    </div>
  );
}
