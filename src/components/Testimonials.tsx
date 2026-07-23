import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/catalog';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-16 md:py-24 bg-white border-y border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest font-bold text-[#6B8E23]">
            Experiencias Reales
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#333333] mt-1">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2">
            Familias, jóvenes y profesionistas que confían en Los Girasoles para vestir bien y ahorrar.
          </p>
          <div className="w-16 h-1 bg-[#F4C542] mx-auto mt-4 rounded-full" />
        </div>

        {/* Carousel Card Container */}
        <div className="max-w-4xl mx-auto relative px-4">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-[#FDFBF7] rounded-3xl p-8 sm:p-12 border border-stone-200/80 shadow-md relative"
            >
              <Quote className="w-12 h-12 text-[#F4C542]/40 absolute top-6 right-8 pointer-events-none" />

              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                
                {/* Avatar */}
                <img
                  src={TESTIMONIALS[currentIndex].avatar}
                  alt={TESTIMONIALS[currentIndex].name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md flex-shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 text-center md:text-left">
                  {/* Rating Stars */}
                  <div className="flex items-center justify-center md:justify-start space-x-1 mb-3 text-[#F4C542]">
                    {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-stone-800 text-base sm:text-lg italic leading-relaxed mb-6 font-normal">
                    "{TESTIMONIALS[currentIndex].comment}"
                  </p>

                  {/* Author Info */}
                  <div>
                    <h4 className="font-heading font-bold text-[#556B2F] text-lg">
                      {TESTIMONIALS[currentIndex].name}
                    </h4>
                    <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                      {TESTIMONIALS[currentIndex].role}
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-stone-100 hover:bg-[#556B2F] hover:text-white text-stone-700 transition-colors shadow-xs"
              title="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center space-x-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? 'w-8 bg-[#556B2F]' : 'w-2.5 bg-stone-300'
                  }`}
                  title={`Ver testimonio ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-stone-100 hover:bg-[#556B2F] hover:text-white text-stone-700 transition-colors shadow-xs"
              title="Siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
