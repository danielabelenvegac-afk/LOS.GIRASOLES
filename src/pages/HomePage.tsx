import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { Benefits } from '../components/Benefits';
import { Product } from '../types';
import { Sparkles, ArrowRight, HeartHandshake, MapPin, Phone, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ products, onQuickView, onAddToCart }) => {
  // Select top 4 featured products for home preview
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="space-y-0">
      {/* Hero Banner */}
      <Hero />

      {/* Benefits / Values */}
      <Benefits />

      {/* Featured Gallery Preview */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#6B8E23] uppercase tracking-widest">
              Destacados de la semana
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#333333] mt-1">
              Descubre Nuestra Galería
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2">
              Prendas americanas únicas, listas para renovar tu clóset al mejor precio.
            </p>
            <div className="w-16 h-1 bg-[#F4C542] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => (
              <motion.div
                key={prod.id}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-stone-100 group">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    <span className="bg-[#556B2F] text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-xs">
                      {prod.category[0]} {prod.category[1] ? `• ${prod.category[1]}` : ''}
                    </span>
                    <span className="bg-[#F4C542] text-[#333333] text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wide shadow-xs">
                      {prod.condition} ({prod.quality})
                    </span>
                  </div>
                  <button
                    onClick={() => onQuickView(prod)}
                    className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm text-[#333333] text-xs font-semibold px-4 py-2 rounded-full shadow hover:bg-[#F4C542] transition-colors opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Vista Rápida
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#6B8E23]">
                      {prod.brand}
                    </span>
                    <h3 className="font-heading font-semibold text-stone-900 text-base line-clamp-1 mt-0.5">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1 line-clamp-2">
                      {prod.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      {prod.originalPrice && (
                        <span className="text-xs text-stone-400 font-medium line-through mr-1.5">
                          ${prod.originalPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-lg font-bold text-[#556B2F]">
                        ${prod.price.toFixed(2)} USD
                      </span>
                    </div>

                    <button
                      onClick={() => onAddToCart(prod, prod.size[0] || 'M')}
                      className="px-3.5 py-1.5 rounded-full bg-[#556B2F] text-white text-xs font-medium hover:bg-[#F4C542] hover:text-[#333333] transition-colors"
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/galeria"
              className="inline-flex items-center space-x-2 px-8 py-4 rounded-full bg-[#556B2F] text-white font-semibold text-sm hover:bg-[#F4C542] hover:text-[#333333] transition-colors shadow-md"
            >
              <span>Ver Galería Completa ({products.length} Prendas)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Contact & Location Banner */}
      <section className="py-16 bg-[#556B2F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center space-x-1.5 bg-[#F4C542] text-[#333333] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Visítanos hoy mismo</span>
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold">
              ¿Buscas prendas en tu talla exacta?
            </h2>
            <p className="text-stone-100 text-sm sm:text-base leading-relaxed">
              Escríbenos por WhatsApp para enviarte fotos personalizadas o visítanos en nuestra boutique.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/593980447948?text=Hola%20Los%20Girasoles,%20quisiera%20consultar%20prendas%20disponibles"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-semibold text-sm shadow-md transition-colors"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Escribir por WhatsApp</span>
              </a>
              <Link
                to="/contactanos"
                className="inline-flex items-center space-x-2 px-6 py-3.5 bg-white text-[#333333] hover:bg-[#F4C542] rounded-full font-semibold text-sm shadow-md transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#556B2F]" />
                <span>Ubicación</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
