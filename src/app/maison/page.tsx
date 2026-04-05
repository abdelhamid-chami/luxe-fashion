"use client";

import PageHeader from "@/components/PageHeader";
import Image from "next/image";

export default function MaisonPage() {
  return (
    <div className="flex flex-col w-full pb-24">
      <PageHeader 
        title="Notre Histoire" 
        subtitle="La Maison LUXE" 
        description="Une histoire de passion, d'artisanat et d'élégance marocaine, transmise à travers nos créations intemporelles."
      />

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 w-full">
        {/* Editorial Block 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-32">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/collection-editorial.png"
              alt="Héritage LUXE"
              fill
              className="object-cover"
            />
          </div>
          <div className="prose prose-invert prose-p:leading-relaxed prose-headings:font-serif prose-headings:font-light max-w-xl">
            <h2 className="text-3xl text-[var(--foreground)] mb-6">L'Essence de LUXE</h2>
            <p className="text-[var(--foreground-muted)] text-base">
              Née au cœur de Casablanca il y a plus de 12 ans, la Maison LUXE s'est donnée 
              pour mission de redéfinir l'élégance marocaine. Nous fusionnons l'exigence 
              de la haute couture internationale avec la richesse inépuisable de notre héritage local.
            </p>
            <p className="text-[var(--foreground-muted)] text-base mt-4">
              Chaque collection est conçue comme un hommage à la féminité moderne : forte, 
              décomplexée, et ancrée dans ses racines. Nos pièces sont pensées pour durer 
              et se transmettre.
            </p>
          </div>
        </div>

        {/* Editorial Block 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center flex-col-reverse lg:flex-row-reverse mb-32">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/collection-summer.png"
              alt="Savoir-faire"
              fill
              className="object-cover"
            />
          </div>
          <div className="prose prose-invert prose-p:leading-relaxed prose-headings:font-serif prose-headings:font-light max-w-xl lg:pl-12">
            <h2 className="text-3xl text-[var(--foreground)] mb-6">Un Savoir-Faire d'Exception</h2>
            <p className="text-[var(--foreground-muted)] text-base">
              Dans nos ateliers, des couturiers, brodeurs et artisans maroquiniers aux doigts 
              d'or donnent vie à nos croquis. La maîtrise de la broderie sfifa, l'utilisation 
              du cuir de Fès ou encore la passementerie traditionnelle sont intégrées de 
              manière subtile et contemporaine.
            </p>
            <p className="text-[var(--foreground-muted)] text-base mt-4">
              Nous sélectionnons minutieusement nos matières : de la soie pure, du cachemire 
              sourcé éthiquement, et des lins respirants, pour assurer un confort absolu et 
              un tombé parfait.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
