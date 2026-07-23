import React from 'react';
import { AboutUs } from '../components/AboutUs';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Sun, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-stone-50">
      {/* Page Header */}
      <div className="bg-[#556B2F] text-white py-12 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-flex items-center space-x-1.5 bg-[#F4C542] text-[#333333] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5" />
            <span>Conócenos Mejor</span>
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight">
            Sobre Nosotros
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Descubre la historia y filosofía detrás de Los Girasoles: moda americana de calidad, accesible y sostenible.
          </p>
        </div>
      </div>

      {/* Main About Component */}
      <AboutUs />

      {/* Philosophy Cards */}
      <section className="py-16 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-stone-900">
              Nuestros Pilares Fundamentales
            </h2>
            <div className="w-12 h-1 bg-[#F4C542] mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#FDFBF7] p-8 rounded-2xl border border-stone-200/80 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#556B2F]/10 text-[#556B2F] flex items-center justify-center font-bold text-xl">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-stone-900">
                Selección de Calidad
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Cada prenda es inspeccionada individualmente para garantizar costuras firmes, telas suaves y estado impecable antes de ponerse a la venta.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-8 rounded-2xl border border-stone-200/80 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#F4C542]/20 text-[#333333] flex items-center justify-center font-bold text-xl">
                <Sun className="w-6 h-6 text-[#F4C542]" />
              </div>
              <h3 className="font-heading text-xl font-bold text-stone-900">
                Precios Accesibles
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Creemos firmemente que el gran estilo no debe vaciar tu bolsillo. Ofrecemos marcas reconocidas con descuentos de hasta el 70%.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-8 rounded-2xl border border-stone-200/80 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xl">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-stone-900">
                Sostenibilidad
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Fomentamos el consumo circular y responsable de la moda, extendiendo el ciclo de vida de ropa de excelente calidad.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/galeria"
              className="inline-flex items-center space-x-2 px-8 py-4 rounded-full bg-[#556B2F] text-white font-semibold text-sm hover:bg-[#F4C542] hover:text-[#333333] transition-colors shadow-md"
            >
              <span>Explorar Nuestra Galería de Prendas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

