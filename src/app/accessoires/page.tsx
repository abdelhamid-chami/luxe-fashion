import PageHeader from "@/components/PageHeader";
import FilteredProductGrid from "@/components/FilteredProductGrid";
import { getProducts } from "@/app/actions/product";

export default async function AccessoiresPage() {
  const { data } = await getProducts("accessoires");
  return (
    <div className="flex flex-col w-full pb-24">
      <PageHeader
        title="Accessoires"
        subtitle="La Touche Finale"
        description="L'artisanat marocain sublimé. Sacs en cuir pleine fleur, ceintures tressées et détails précieux pour parfaire votre tenue."
      />
      <div className="px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto w-full">
        <FilteredProductGrid products={data as any[]} />
      </div>
    </div>
  );
}
