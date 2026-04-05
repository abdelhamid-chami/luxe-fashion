import HeroSection from "@/components/HeroSection";
import ProductShowcase from "@/components/ProductShowcase";
import CollectionGrid from "@/components/CollectionGrid";
import BrandFeatures from "@/components/BrandFeatures";
import Testimonials from "@/components/Testimonials";
import { getProducts } from "@/app/actions/product";

export default async function Home() {
  const { data: allProducts } = await getProducts();

  return (
    <div className="flex flex-col w-full">
      <HeroSection />

      <div className="section-divider" />

      <ProductShowcase products={allProducts as any} />

      <div className="section-divider" />

      <CollectionGrid />

      <div className="section-divider" />

      <BrandFeatures />

      <div className="section-divider" />

      <Testimonials />
    </div>
  );
}
