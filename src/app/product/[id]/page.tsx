import { getProductById } from "@/app/actions/product";
import ProductDetailContent from "./ProductDetailContent";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await getProductById(id);
  if (!res.data) return { title: "Produit non trouvé | LUXE" };
  
  return {
    title: `${res.data.name} | Collection LUXE`,
    description: res.data.subtitle || res.data.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await getProductById(id);

  if (!res.data) {
    notFound();
  }

  return <ProductDetailContent product={res.data} />;
}
