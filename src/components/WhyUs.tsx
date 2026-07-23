import React from 'react';
import { Sparkles, ShieldCheck, HeartHandshake, Smile, Award } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyUs: React.FC = () => {
  const points = [
    {
      icon: Sparkles,
      title: 'Prendas seleccionadas',
      description: 'Importamos ropa americana eligiendo únicamente piezas en excelente estado, con estilo actual y diseños atractivos.'
    },
    {
      icon: ShieldCheck,
      title: 'Calidad garantizada',
      description: 'Revisamos minuciosamente cada zipper, costura y tela. Entregamos prendas listas para usar con total confianza.'
    },
    {
      icon: HeartHandshake,
      title: 'Precios accesibles',
      description: 'Ofrecemos precios justos que cuidan la economía familiar sin sacrificar el buen vestir ni las marcas que te gustan.'
    },
    {
      icon: Smile,
      title: 'Atención personalizada',
      description: 'Te asesoramos con calidez y paciencia para encontrar las tallas y estilos idóneos para ti y toda tu familia.'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#556B2F] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          
          {/* Decorative background circle */}
          <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-[#F4C542]/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -top-16 w-80 h-80 rounded-full bg-[#6B8E23]/30 blur-2xl pointer-events-none" />

          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-12 relative z-10">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#F4C542] text-[#333333] text-xs font-bold uppercase tracking-wider mb-3">
              <Award className="w-4 h-4" />
              <span>Nuestra Promesa</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              ¿Por qué elegir Los Girasoles?
            </h2>
            <p className="text-stone-200 text-sm sm:text-base mt-2">
              Transformamos la experiencia de comprar ropa americana en una atención boutique, cercana y confiable.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {points.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 hover:bg-white/15 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F4C542] text-[#333333] flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-stone-200 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
