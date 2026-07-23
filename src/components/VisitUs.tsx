import React, { useState } from 'react';
import { MapPin, Phone, Clock, MessageSquare, Send, Facebook, Instagram, CheckCircle2, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const VisitUs: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 5000);
  };

  return (
    <section id="contactanos" className="py-16 md:py-24 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest font-bold text-[#6B8E23]">
            Estamos para atenderte
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#333333] mt-1">
            Contáctanos
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2">
            Escríbenos por WhatsApp, síguenos en redes sociales, visítanos en nuestra boutique o envíanos un mensaje directo.
          </p>
          <div className="w-16 h-1 bg-[#F4C542] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Contact Details & Info (Left 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#FDFBF7] rounded-3xl p-7 border border-stone-200/90 shadow-sm space-y-6">
              
              {/* Phones & WhatsApp */}
              <div className="flex items-start space-x-4">
                <div className="w-11 h-11 rounded-xl bg-[#F4C542] text-[#333333] flex items-center justify-center flex-shrink-0 mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-stone-900 text-base">
                    Teléfono & WhatsApp
                  </h4>
                  <p className="text-stone-600 text-sm mt-0.5">
                    Tel: <a href="tel:+593933132359" className="font-semibold text-stone-800 hover:underline">+593 933 132 359</a>
                  </p>
                  <p className="text-stone-600 text-sm">
                    WhatsApp: <a href="https://wa.me/593980447948" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#556B2F] hover:underline">+593 980 447 948</a>
                  </p>
                  <a
                    href="https://wa.me/593980447948?text=Hola%20Los%20Girasoles,%20quisiera%20mas%20informacion"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 mt-3 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Enviar mensaje por WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start space-x-4 pt-4 border-t border-stone-200/60">
                <div className="w-11 h-11 rounded-xl bg-[#6B8E23]/20 text-[#556B2F] flex items-center justify-center flex-shrink-0 mt-1">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-stone-900 text-base">
                    Horario de Atención
                  </h4>
                  <p className="text-stone-600 text-sm mt-0.5">
                    Lunes a Sábado: <span className="font-semibold text-stone-800">10:00 AM – 8:00 PM</span>
                  </p>
                  <p className="text-stone-600 text-sm">
                    Domingos: <span className="font-semibold text-stone-800">11:00 AM – 6:00 PM</span>
                  </p>
                </div>
              </div>

              {/* Social Networks */}
              <div className="pt-4 border-t border-stone-200/60">
                <h4 className="font-heading font-bold text-stone-900 text-sm mb-3">
                  Redes Sociales
                </h4>
                <div className="flex items-center space-x-3">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white rounded-xl border border-stone-200 text-stone-700 hover:bg-[#556B2F] hover:text-white transition-colors flex items-center space-x-2 text-xs font-semibold shadow-xs"
                  >
                    <Facebook className="w-4 h-4 text-blue-600" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white rounded-xl border border-stone-200 text-stone-700 hover:bg-[#556B2F] hover:text-white transition-colors flex items-center space-x-2 text-xs font-semibold shadow-xs"
                  >
                    <Instagram className="w-4 h-4 text-pink-600" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Asesoría & Ventajas de Atención Card (Fills white space next to the form) */}
            <div className="bg-[#556B2F] text-white rounded-3xl p-7 shadow-md space-y-4">
              <div className="inline-flex items-center space-x-2 bg-[#F4C542] text-[#333333] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                <MessageCircle className="w-3.5 h-3.5 fill-current text-[#556B2F]" />
                <span>Atención Preferencial</span>
              </div>
              
              <h3 className="font-heading font-bold text-xl text-white">
                ¿Cómo te ayudamos hoy?
              </h3>

              <ul className="space-y-3.5 text-xs sm:text-sm text-stone-100">
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#F4C542]/20 text-[#F4C542] flex items-center justify-center flex-shrink-0 font-bold text-xs mt-0.5">1</span>
                  <div>
                    <strong className="text-white block font-semibold">Fotos en vivo por WhatsApp:</strong>
                    Te enviamos fotos actualizadas de los modelos disponibles en tu talla exacta.
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#F4C542]/20 text-[#F4C542] flex items-center justify-center flex-shrink-0 font-bold text-xs mt-0.5">2</span>
                  <div>
                    <strong className="text-white block font-semibold">Reserva sin costo por 24 horas:</strong>
                    ¿Te gustó una prenda? Escríbenos y te la guardamos para que te la pruebes en la boutique.
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-[#F4C542]/20 text-[#F4C542] flex items-center justify-center flex-shrink-0 font-bold text-xs mt-0.5">3</span>
                  <div>
                    <strong className="text-white block font-semibold">Respuesta Inmediata:</strong>
                    Atendemos tus inquietudes en minutos dentro del horario de atención.
                  </div>
                </li>
              </ul>
            </div>

          </div>

          {/* Location & Form (Right 7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Ubicación & Embedded Map */}
            <div className="bg-[#FDFBF7] rounded-3xl p-7 border border-stone-200/90 shadow-sm space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-[#556B2F] text-white flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-stone-900">
                    Ubicación
                  </h3>
                  <p className="text-stone-600 text-sm">
                    Av. Principal #450, Col. Centro, Ciudad Juárez, CHIH, México.
                  </p>
                </div>
              </div>

              {/* Directly embedded Google Map without extra buttons */}
              <div className="bg-stone-100 rounded-2xl overflow-hidden border border-stone-200 shadow-xs relative min-h-[260px] mt-4">
                <iframe
                  title="Ubicación Los Girasoles"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3391.2345!2d-106.48!3d31.73!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDQzJzQ4LjAiTiAxMDbDscAyOCc0OC4wIlc!5e0!3m2!1ses!2smx!4v1620000000000!5m2!1ses!2smx"
                  className="w-full h-64 border-0"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Contact Inquiry Form */}
            <div className="bg-[#FDFBF7] rounded-3xl p-7 border border-stone-200/90 shadow-sm">
              <h3 className="font-heading font-bold text-xl text-stone-900 mb-1 flex items-center space-x-2">
                <MessageSquare className="w-5 h-5 text-[#556B2F]" />
                <span>Envíanos un mensaje</span>
              </h3>
              <p className="text-xs text-stone-500 mb-6">
                ¿Buscas una talla en específico o una prenda en particular? Completa tus datos y te contestamos velozmente.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-2"
                >
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-heading font-bold text-base">¡Mensaje enviado con éxito!</h4>
                  <p className="text-xs">
                    Gracias por contactar a Los Girasoles. Te responderemos en breve por WhatsApp o teléfono.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej. Ana María Pérez"
                        className="w-full px-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-[#556B2F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Ej. 093 313 2359 / 098 044 7948"
                        className="w-full px-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-[#556B2F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Correo Electrónico (Opcional)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ana@ejemplo.com"
                      className="w-full px-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-[#556B2F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Mensaje o Consulta *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Me interesa saber si tienen chaquetas de mezclilla en talla M..."
                      className="w-full px-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-[#556B2F] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-xl btn-primary font-bold text-sm flex items-center justify-center space-x-2 shadow-md"
                  >
                    <Send className="w-4 h-4 text-[#F4C542]" />
                    <span>Enviar consulta</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
