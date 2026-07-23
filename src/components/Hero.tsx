import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, ShieldCheck, HeartHandshake, MapPin } from 'lucide-react';
import heroImg from '../assets/images/hero_fashion_banner_1784840317932.jpg';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] pt-24 flex items-center justify-center overflow-hidden bg-stone-900 text-white">
      {/* Background Parallax Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Los Girasoles Moda Americana"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-900/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 text-center flex flex-col items-center">
        
        {/* Brand Tag Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#F4C542]/20 border border-[#F4C542]/40 text-[#F4C542] backdrop-blur-sm text-xs sm:text-sm font-semibold mb-6"
        >
          <Sparkles className="w-4 h-4 text-[#F4C542]" />
          <span>Estilo, calidad y ahorro en un solo lugar</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4"
        >
          <span className="block text-white">Los Girasoles</span>
          <span className="block text-[#F4C542] mt-2 font-light italic">Moda Americana Accesible</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-stone-200 font-normal leading-relaxed mb-10"
        >
          Encuentra prendas únicas, modernas y de excelente calidad a precios que te encantarán. Ropa americana seleccionada para toda la familia.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            to="/galeria"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#556B2F] text-white font-semibold text-base shadow-lg shadow-[#556B2F]/30 hover:bg-[#F4C542] hover:text-[#333333] transition-all transform hover:-translate-y-0.5"
          >
            Ver Galería de Estilos
          </Link>
          <Link
            to="/contactanos"
            className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-white/80 text-white font-semibold text-base hover:bg-white hover:text-[#333333] transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
          >
            <MapPin className="w-5 h-5" />
            <span>Contáctanos</span>
          </Link>
        </motion.div>

        {/* Highlight Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-6 border-t border-white/10"
        >
          <div className="flex items-center justify-center space-x-2 text-stone-300 text-sm font-medium">
            <ShieldCheck className="w-5 h-5 text-[#F4C542]" />
            <span>Prendas 100% Seleccionadas</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-stone-300 text-sm font-medium">
            <HeartHandshake className="w-5 h-5 text-[#F4C542]" />
            <span>Consumo Sostenible & Responsable</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-stone-300 text-sm font-medium">
            <Sparkles className="w-5 h-5 text-[#F4C542]" />
            <span>Novedades Semanales</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

