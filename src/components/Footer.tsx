import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, MapPin, Mail, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800">
          
          {/* Brand Col (2 cols wide on desktop) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <Logo variant="horizontal" size="md" theme="dark" />
            </Link>

            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              "Estilo, calidad y ahorro en un solo lugar." Ofrecemos prendas americanas seleccionadas con amor para toda la familia, promoviendo la moda sostenible.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-800 hover:bg-[#556B2F] hover:text-white flex items-center justify-center transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-800 hover:bg-[#556B2F] hover:text-white flex items-center justify-center transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/593980447948"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-stone-800 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-base">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li><Link to="/" className="hover:text-[#F4C542] transition-colors">Inicio</Link></li>
              <li><Link to="/galeria" className="hover:text-[#F4C542] transition-colors">Galería</Link></li>
              <li><Link to="/sobre-nosotros" className="hover:text-[#F4C542] transition-colors">Sobre Nosotros</Link></li>
              <li><Link to="/contactanos" className="hover:text-[#F4C542] transition-colors">Contáctanos</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-base">
              Contacto
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#F4C542] flex-shrink-0 mt-0.5" />
                <span>Av. Principal #450, Col. Centro</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#F4C542] flex-shrink-0" />
                <span>+593 933 132 359 / +593 980 447 948</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#F4C542] flex-shrink-0" />
                <span>contacto@losgirasolesmoda.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Los Girasoles: Moda Americana Accesible. Todos los derechos reservados.</p>
          <p className="flex items-center space-x-1">
            <span>Hecho con</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
            <span>para el consumo responsable y accesible.</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

