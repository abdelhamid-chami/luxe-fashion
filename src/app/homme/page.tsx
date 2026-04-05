import PageHeader from "@/components/PageHeader";
import FilteredProductGrid from "@/components/FilteredProductGrid";
import { getProducts } from "@/app/actions/product";

export default async function HommePage() {
  const { data } = await getProducts("homme");
  return (
    <div className="flex flex-col w-full pb-24">
      <PageHeader
        title="Homme"
        subtitle="L'Essentiel"
        description="Le vestiaire masculin revisité. Des matières nobles et des coupes précises pour une allure sophistiquée en toute circonstance."
      />
      <div className="px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto w-full">
        <FilteredProductGrid products={data as any[]} />
      </div>
    </div>
  );
}
