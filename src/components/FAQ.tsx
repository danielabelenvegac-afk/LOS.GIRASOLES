import React, { useState } from 'react';
import { FAQS } from '../data/catalog';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-[#FDFBF7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#556B2F] uppercase tracking-wider bg-[#6B8E23]/10 px-3.5 py-1.5 rounded-full mb-3">
            <HelpCircle className="w-4 h-4 text-[#556B2F]" />
            <span>Resolvemos tus dudas</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#333333]">
            Preguntas Frecuentes
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2">
            Todo lo que necesitas saber antes de tu compra o tu visita a nuestra tienda.
          </p>
          <div className="w-16 h-1 bg-[#F4C542] mx-auto mt-4 rounded-full" />
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-stone-200/90 shadow-xs overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between space-x-4 focus:outline-none hover:bg-stone-50/80 transition-colors"
                >
                  <span className="font-heading font-bold text-stone-900 text-base sm:text-lg">
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-full bg-stone-100 text-[#556B2F] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#F4C542] text-[#333333]' : ''}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 sm:px-6 pb-6 text-stone-600 text-sm sm:text-base leading-relaxed border-t border-stone-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Extra help box */}
        <div className="mt-10 p-6 rounded-2xl bg-white border border-stone-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-heading font-bold text-stone-900 text-base">
              ¿Tienes alguna duda adicional?
            </h4>
            <p className="text-xs text-stone-500 mt-0.5">
              Escríbenos por WhatsApp y una asesora te atenderá de inmediato.
            </p>
          </div>
          <a
            href="https://wa.me/593980447948?text=Hola%20Los%20Girasoles,%20tengo%20una%20consulta%20sobre%20sus%20prendas"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-full btn-primary text-xs font-bold whitespace-nowrap"
          >
            Consultar por WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
};
