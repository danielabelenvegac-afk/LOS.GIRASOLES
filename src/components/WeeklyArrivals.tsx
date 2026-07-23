import React from 'react';
import { Product } from '../types';
import { Sparkles, Eye, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface WeeklyArrivalsProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export const WeeklyArrivals: React.FC<WeeklyArrivalsProps> = ({
  products,
  onQuickView,
  onAddToCart,
}) => {
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <section id="novedades" className="py-16 md:py-24 bg-white border-y border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#556B2F] uppercase tracking-wider bg-[#F4C542]/20 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#556B2F]" />
              <span>Recién Llegadas</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#333333]">
              Novedades de la Semana
            </h2>
            <p className="text-stone-600 text-sm md:text-base mt-2 max-w-xl">
              Cada semana renovamos nuestro catálogo con ropa americana seleccionada pieza por pieza. ¡Piezas únicas que vuelan rápido!
            </p>
          </div>

          <a
            href="#galeria"
            className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-sm font-semibold text-[#556B2F] hover:text-[#F4C542] transition-colors"
          >
            <span>Ver todo el catálogo</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] bg-stone-100 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Category & Condition Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                  <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#556B2F] text-white rounded-md shadow-xs">
                    {product.category[0]} {product.category[1] ? `• ${product.category[1]}` : ''}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-[#F4C542] text-[#333333] rounded-md shadow-xs">
                    {product.condition} ({product.quality})
                  </span>
                </div>

                {/* Hover Quick View overlay */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
                  <button
                    onClick={() => onQuickView(product)}
                    className="p-3 bg-white text-stone-800 rounded-full shadow-md hover:bg-[#F4C542] transition-colors"
                    title="Vista Rápida"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => onAddToCart(product, product.size[0] || 'M')}
                    className="p-3 bg-[#556B2F] text-white rounded-full shadow-md hover:bg-[#F4C542] hover:text-[#333333] transition-colors"
                    title="Añadir a mi bolsa"
                  >
                    <ShoppingBag className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                    {product.brand}
                  </span>
                  <h3 
                    onClick={() => onQuickView(product)}
                    className="font-heading font-semibold text-stone-900 text-base mt-1 line-clamp-1 hover:text-[#556B2F] cursor-pointer"
                  >
                    {product.name}
                  </h3>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-xs text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                      Tallas: {product.size.join(', ')}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-[#556B2F]">
                      ${product.price.toFixed(2)} USD
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-stone-400 line-through ml-2">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onQuickView(product)}
                    className="text-xs font-semibold text-[#556B2F] hover:underline"
                  >
                    Ver detalle
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
