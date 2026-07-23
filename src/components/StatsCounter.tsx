import React from 'react';
import { motion } from 'motion/react';
import { Shirt, Users, Calendar, Sparkles } from 'lucide-react';

export const StatsCounter: React.FC = () => {
  const stats = [
    {
      icon: Shirt,
      value: '+500',
      label: 'Prendas disponibles en catálogo',
      highlight: 'Variedad constante'
    },
    {
      icon: Users,
      value: '98%',
      label: 'Clientes satisfechos',
      highlight: 'Familias felices'
    },
    {
      icon: Calendar,
      value: 'Semanal',
      label: 'Nuevos ingresos de ropa',
      highlight: 'Surtido fresco'
    },
    {
      icon: Sparkles,
      value: '100%',
      label: 'Excelente calidad garantizada',
      highlight: 'Revisión estricta'
    }
  ];

  return (
    <section className="py-14 bg-[#556B2F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-4 pt-6 md:pt-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#F4C542] text-[#333333] flex items-center justify-center mb-3 shadow-md">
                  <Icon className="w-6 h-6 stroke-[2]" />
                </div>
                <span className="font-heading font-extrabold text-3xl sm:text-4xl text-[#F4C542]">
                  {stat.value}
                </span>
                <span className="font-semibold text-white text-sm sm:text-base mt-1">
                  {stat.label}
                </span>
                <span className="text-xs text-stone-300 mt-0.5 font-medium">
                  {stat.highlight}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
