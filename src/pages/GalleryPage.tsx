import React from 'react';
import { StyleGallery } from '../components/StyleGallery';
import { Product } from '../types';
import { Sparkles, ShoppingBag } from 'lucide-react';

interface GalleryPageProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  products,
  onQuickView,
  onAddToCart,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <div className="pt-20 min-h-screen bg-stone-50">
      {/* Page Header */}
      <div className="bg-[#556B2F] text-white py-12 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-flex items-center space-x-1.5 bg-[#F4C542] text-[#333333] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Catálogo Completo</span>
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight">
            Galería de Estilos
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Explora nuestra colección seleccionada de prendas americanas para dama, caballero y niños. Encuentra la prenda perfecta para cada ocasión.
          </p>
        </div>
      </div>

      {/* Gallery Catalog Component */}
      <StyleGallery
        products={products}
        onQuickView={onQuickView}
        onAddToCart={onAddToCart}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
    </div>
  );
};
