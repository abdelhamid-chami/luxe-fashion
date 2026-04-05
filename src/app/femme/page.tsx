import PageHeader from "@/components/PageHeader";
import FilteredProductGrid from "@/components/FilteredProductGrid";
import { getProducts } from "@/app/actions/product";

export default async function FemmePage() {
  const { data } = await getProducts("femme");
  return (
    <div className="flex flex-col w-full pb-24">
      <PageHeader
        title="Femme"
        subtitle="Prêt-à-porter"
        description="Une garde-robe pensée pour la femme moderne. Des silhouettes fluides aux coupes structurées, chaque pièce célèbre l'élégance et la liberté de mouvement."
      />
      <div className="px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto w-full">
        <FilteredProductGrid products={data as any[]} />
      </div>
    </div>
  );
}
