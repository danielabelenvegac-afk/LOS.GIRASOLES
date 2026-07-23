import React from 'react';
import { motion } from 'motion/react';
import { Sun, Heart, Sparkles, CheckCircle } from 'lucide-react';
import boutiqueImg from '../assets/images/about_boutique_1784840327924.jpg';

export const AboutUs: React.FC = () => {
  return (
    <section id="sobre-nosotros" className="py-16 md:py-24 bg-[#FDFBF7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Overlay Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={boutiqueImg}
                alt="Boutique Los Girasoles"
                className="w-full h-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent" />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white p-5 rounded-2xl shadow-xl border border-stone-100 max-w-xs flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-[#F4C542] text-[#333333] flex items-center justify-center font-bold text-xl flex-shrink-0">
                <Sun className="w-7 h-7 stroke-[2]" />
              </div>
              <div>
                <p className="font-heading font-bold text-stone-900 text-sm">
                  Consumo Consciente
                </p>
                <p className="text-xs text-stone-500 mt-0.5">
                  Prendas seleccionadas con amor y dedicación.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Text Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#556B2F] uppercase tracking-wider bg-[#6B8E23]/10 px-3.5 py-1.5 rounded-full mb-3">
                <Heart className="w-3.5 h-3.5 text-[#556B2F]" />
                <span>Nuestra Historia & Valores</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#333333] tracking-tight">
                Sobre Nosotros
              </h2>
              <div className="w-16 h-1 bg-[#F4C542] mt-3 rounded-full" />
            </div>

            {/* Required Text Copy */}
            <div className="space-y-4 text-stone-700 text-base sm:text-lg leading-relaxed font-normal">
              <p className="font-semibold text-[#556B2F] text-lg sm:text-xl">
                En Los Girasoles creemos que vestir bien no debe ser costoso.
              </p>

              <p className="text-stone-600">
                Seleccionamos cuidadosamente prendas americanas nuevas y seminuevas de excelente calidad para ofrecer a nuestros clientes ropa moderna, cómoda y accesible.
              </p>

              <p className="text-stone-600">
                Nuestro compromiso es brindar una experiencia de compra agradable, ayudando a las familias a ahorrar mientras promovemos una moda más sostenible y responsable.
              </p>
            </div>

            {/* Key Value Checks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center space-x-2 text-stone-800 text-sm font-semibold">
                <CheckCircle className="w-5 h-5 text-[#556B2F]" />
                <span>Atención cálida y cercana</span>
              </div>
              <div className="flex items-center space-x-2 text-stone-800 text-sm font-semibold">
                <CheckCircle className="w-5 h-5 text-[#556B2F]" />
                <span>Control de calidad riguroso</span>
              </div>
              <div className="flex items-center space-x-2 text-stone-800 text-sm font-semibold">
                <CheckCircle className="w-5 h-5 text-[#556B2F]" />
                <span>Ahorro real para tu bolsillo</span>
              </div>
              <div className="flex items-center space-x-2 text-stone-800 text-sm font-semibold">
                <CheckCircle className="w-5 h-5 text-[#556B2F]" />
                <span>Compromiso con el planeta</span>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="#contactanos"
                className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full btn-primary font-semibold text-sm shadow-md"
              >
                <Sparkles className="w-4 h-4 text-[#F4C542]" />
                <span>Visítanos</span>
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
