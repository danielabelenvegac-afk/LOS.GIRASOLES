import React, { useState, useMemo } from 'react';
import { Product, ClothingCategory, ClothingCondition } from '../types';
import { Search, Eye, ShoppingBag, Filter, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StyleGalleryProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const StyleGallery: React.FC<StyleGalleryProps> = ({
  products,
  onQuickView,
  onAddToCart,
  searchQuery,
  setSearchQuery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [selectedCondition, setSelectedCondition] = useState<string>('Todas');
  const [selectedQuality, setSelectedQuality] = useState<string>('Todas');

  const categories: string[] = [
    'Todas',
    'Damas',
    'Caballeros',
    'Niños',
    'Casual',
    'Formal',
    'Deportivo',
    'Chaquetas',
    'Jeans',
    'Vestidos'
  ];

  const conditions: string[] = ['Todas', 'Nuevo', 'Seminuevo', 'Usado'];
  const qualities: string[] = ['Todas', 'Normal', 'Triple A', 'Premium'];

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category check
      const matchesCategory =
        selectedCategory === 'Todas' ||
        p.category.includes(selectedCategory as ClothingCategory);

      // Condition check
      const matchesCondition =
        selectedCondition === 'Todas' || p.condition === selectedCondition;

      // Quality check
      const matchesQuality =
        selectedQuality === 'Todas' || p.quality === selectedQuality;

      // Search check
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q);

      return matchesCategory && matchesCondition && matchesQuality && matchesSearch;
    });
  }, [products, selectedCategory, selectedCondition, selectedQuality, searchQuery]);

  return (
    <section id="galeria" className="py-16 md:py-24 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widest font-bold text-[#6B8E23]">
            Catálogo Exclusivo
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#333333] mt-1">
            Galería de Estilos
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2">
            Explora prendas americanas de calidad premium. Selecciona tu estilo favorito y consulta disponibilidad al instante.
          </p>
        </div>

        {/* Search & Filter Controls Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200/80 mb-10">
          
          {/* Search Input Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por prenda, marca (Levi's, GAP, Zara...), color o estilo..."
              className="w-full pl-12 pr-10 py-3.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#556B2F] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Categories Horizontal Scroll Chips */}
          <div className="mb-4">
            <div className="flex items-center space-x-2 text-xs font-semibold text-stone-500 mb-2">
              <Filter className="w-3.5 h-3.5 text-[#556B2F]" />
              <span>Categorías:</span>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#556B2F] text-white shadow-xs font-semibold'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Condition & Quality Filter Badges */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-stone-100">
            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
              <span className="text-xs font-semibold text-stone-500">Clasificación:</span>
              {conditions.map((cond) => (
                <button
                  key={cond}
                  onClick={() => setSelectedCondition(cond)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    selectedCondition === cond
                      ? 'bg-[#F4C542] text-[#333333] font-bold'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
              <span className="text-xs font-semibold text-stone-500">Calidad:</span>
              {qualities.map((qual) => (
                <button
                  key={qual}
                  onClick={() => setSelectedQuality(qual)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    selectedQuality === qual
                      ? 'bg-[#556B2F] text-white font-bold'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {qual}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6 px-1">
          <p className="text-sm font-medium text-stone-500">
            Mostrando <span className="font-bold text-[#556B2F]">{filteredProducts.length}</span> prendas disponibles ($1.50 - $20.00 USD)
          </p>
          {(selectedCategory !== 'Todas' || selectedCondition !== 'Todas' || selectedQuality !== 'Todas' || searchQuery !== '') && (
            <button
              onClick={() => {
                setSelectedCategory('Todas');
                setSelectedCondition('Todas');
                setSelectedQuality('Todas');
                setSearchQuery('');
              }}
              className="text-xs text-[#556B2F] underline hover:text-[#333333]"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Catalog Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-stone-200 max-w-lg mx-auto">
            <Sparkles className="w-12 h-12 text-[#F4C542] mx-auto mb-3" />
            <h3 className="font-heading font-bold text-lg text-stone-800">
              No encontramos prendas con esos filtros
            </h3>
            <p className="text-stone-500 text-sm mt-1 mb-6">
              Prueba cambiar la categoría, borrar el texto de búsqueda o consultar por WhatsApp.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Todas');
                setSelectedCondition('Todas');
                setSelectedQuality('Todas');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 rounded-full btn-primary text-sm font-medium"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all card-hover-lift flex flex-col justify-between"
                >
                  {/* Card Top / Image */}
                  <div>
                    <div className="relative aspect-[3/4] bg-stone-100 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />

                      {/* Category, Condition & Quality Tags */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 max-w-[85%]">
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#556B2F] text-white shadow-xs truncate">
                          {product.category[0]} {product.category[1] ? `• ${product.category[1]}` : ''}
                        </span>
                        <div className="flex items-center gap-1">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide shadow-xs ${
                            product.condition === 'Nuevo' 
                              ? 'bg-[#F4C542] text-[#333333]' 
                              : product.condition === 'Seminuevo' 
                              ? 'bg-amber-100 text-amber-900 border border-amber-300' 
                              : 'bg-stone-800 text-stone-100'
                          }`}>
                            {product.condition}
                          </span>
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide bg-stone-900/85 backdrop-blur-xs text-amber-300 border border-amber-400/30 shadow-xs">
                            {product.quality}
                          </span>
                        </div>
                      </div>

                      {/* Quick Action Overlay */}
                      <div className="absolute inset-0 bg-black/25 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center space-x-3 p-4">
                        <button
                          onClick={() => onQuickView(product)}
                          className="px-4 py-2 bg-white text-stone-900 rounded-full font-semibold text-xs shadow-md hover:bg-[#F4C542] transition-colors flex items-center space-x-1"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Ver Detalle</span>
                        </button>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-4">
                      <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                        <span className="font-semibold text-[#6B8E23] uppercase">
                          {product.brand}
                        </span>
                        <span className="bg-stone-100 px-2 py-0.5 rounded text-stone-600">
                          {product.color}
                        </span>
                      </div>

                      <h3 
                        onClick={() => onQuickView(product)}
                        className="font-heading font-semibold text-stone-900 text-base leading-snug line-clamp-1 hover:text-[#556B2F] cursor-pointer"
                      >
                        {product.name}
                      </h3>

                      <p className="text-xs text-stone-500 line-clamp-2 mt-1 leading-relaxed">
                        {product.description}
                      </p>

                      <div className="mt-3 flex items-center gap-1 flex-wrap">
                        {product.size.map((sz) => (
                          <span
                            key={sz}
                            className="text-[10px] font-bold text-stone-600 bg-stone-100 px-2 py-0.5 rounded border border-stone-200"
                          >
                            Talla {sz}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom / Price & CTA */}
                  <div className="p-4 pt-2 border-t border-stone-100 flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-xl font-extrabold text-[#556B2F]">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="text-xs text-stone-500 font-normal"> USD</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onAddToCart(product, product.size[0] || 'M')}
                        className="px-3.5 py-2 bg-[#556B2F] hover:bg-[#F4C542] hover:text-[#333333] text-white rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5 shadow-xs"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Agregar</span>
                      </button>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

      </div>
    </section>
  );
};
