import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const FloatingWhatsApp: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = message.trim() || 'Hola Los Girasoles, me gustaría recibir más información sobre sus prendas disponibles.';
    const url = `https://wa.me/593980447948?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setOpen(false);
    setMessage('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* Popover Form */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden w-80 sm:w-96 text-stone-800"
          >
            {/* Header */}
            <div className="bg-[#556B2F] p-4 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm">Los Girasoles</h4>
                  <p className="text-[11px] text-stone-200">Atención inmediata en WhatsApp</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-white/80 hover:text-white p-1"
                aria-label="Cerrar chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <form onSubmit={sendWhatsApp} className="p-4 bg-[#FDFBF7]">
              <div className="bg-white p-3 rounded-xl border border-stone-200 mb-3 text-xs text-stone-600 leading-relaxed shadow-xs">
                👋 ¡Hola! ¿Buscas alguna prenda, talla o tienes dudas sobre nuestra ropa americana? Escríbenos aquí.
              </div>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribe tu mensaje aquí..."
                rows={3}
                className="w-full p-3 bg-white border border-stone-200 rounded-xl text-xs focus:ring-2 focus:ring-[#556B2F] focus:outline-none mb-3 resize-none"
              />

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-sm transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Iniciar Chat de WhatsApp</span>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xl hover:bg-emerald-600 transition-transform transform hover:scale-110 focus:outline-none relative group"
        aria-label="Contacto de WhatsApp"
        title="Contactar por WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-white" />
      </button>

    </div>
  );
};
