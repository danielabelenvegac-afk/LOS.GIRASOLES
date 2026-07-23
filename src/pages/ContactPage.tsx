import React from 'react';
import { VisitUs } from '../components/VisitUs';
import { Phone, MessageCircle, MapPin, Mail, Clock, Sparkles } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-stone-50">
      {/* Page Header */}
      <div className="bg-[#556B2F] text-white py-12 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-flex items-center space-x-1.5 bg-[#F4C542] text-[#333333] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <Phone className="w-3.5 h-3.5" />
            <span>Atención Personalizada</span>
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight">
            Contáctanos
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Estamos listos para ayudarte. Chatea por WhatsApp con nosotros, visita nuestra boutique o envíanos un mensaje directo.
          </p>
        </div>
      </div>

      {/* Direct WhatsApp Callout Banner */}
      <div className="bg-[#F4C542] py-4 px-4 sm:px-6 text-[#333333] shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-5 h-5 fill-current" />
            </div>
            <div>
              <p className="font-bold text-sm sm:text-base leading-tight">
                ¿Prefieres atención inmediata?
              </p>
              <p className="text-xs text-stone-800">
                Respuesta rápida por WhatsApp para fotos de prendas en tu talla
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/593980447948?text=Hola%20Los%20Girasoles,%20quisiera%20consultar%20prendas%20disponibles"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-stone-900 text-white hover:bg-emerald-700 font-semibold text-xs sm:text-sm rounded-full transition-colors flex items-center space-x-2 flex-shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400 fill-current" />
            <span>Abrir WhatsApp Ahora</span>
          </a>
        </div>
      </div>

      {/* Main Contact, Location & Form Section */}
      <VisitUs />
    </div>
  );
};
