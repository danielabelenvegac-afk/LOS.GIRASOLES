import React from 'react';
import { CheckCircle2, Tag, Layers, Leaf } from 'lucide-react';
import { motion } from 'motion/react';

export const Benefits: React.FC = () => {
  const benefitsList = [
    {
      icon: CheckCircle2,
      title: 'Calidad garantizada',
      description: 'Prendas seleccionadas cuidadosamente bajo estrictos estándares de inspección.',
      color: 'bg-[#6B8E23]/10 text-[#556B2F]'
    },
    {
      icon: Tag,
      title: 'Precios accesibles',
      description: 'Moda para todos los presupuestos sin comprometer el estilo ni la durabilidad.',
      color: 'bg-[#F4C542]/20 text-[#333333]'
    },
    {
      icon: Layers,
      title: 'Gran variedad',
      description: 'Diferentes estilos, tallas y marcas americanas reconocidas para toda la familia.',
      color: 'bg-[#556B2F]/10 text-[#556B2F]'
    },
    {
      icon: Leaf,
      title: 'Moda sostenible',
      description: 'Comprar ropa americana promueve el consumo responsable y ayuda al medio ambiente.',
      color: 'bg-emerald-50 text-emerald-700'
    }
  ];

  return (
    <section id="beneficios" className="py-16 md:py-24 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest font-bold text-[#6B8E23]">
            ¿Por qué elegir ropa americana en Los Girasoles?
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#333333] mt-2">
            Ventajas que hacen la diferencia
          </h2>
          <div className="w-16 h-1 bg-[#F4C542] mx-auto mt-4 rounded-full" />
        </div>

        {/* 4 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefitsList.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-7 border border-stone-100 shadow-sm card-hover-lift flex flex-col items-start"
              >
                <div className={`w-14 h-14 rounded-xl ${benefit.color} flex items-center justify-center mb-6`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-bold text-xl text-[#333333] mb-2">
                  {benefit.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
