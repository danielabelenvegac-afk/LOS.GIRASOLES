import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Phone, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onSearchClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onSearchClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Galería', path: '/galeria' },
    { name: 'Sobre Nosotros', path: '/sobre-nosotros' },
    { name: 'Contáctanos', path: '/contactanos' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-stone-100' 
          : 'bg-white/90 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="group flex items-center py-1">
            <Logo variant="horizontal" size="md" theme="light" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    isActive 
                      ? 'text-[#556B2F] font-semibold after:w-full' 
                      : 'text-stone-700 hover:text-[#556B2F]'
                  } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#F4C542] hover:after:w-full after:transition-all ${
                    isActive ? 'after:w-full' : 'after:w-0'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions & Contact button */}
          <div className="flex items-center space-x-3">
            {/* Search Trigger */}
            <button
              onClick={onSearchClick}
              className="p-2 text-stone-600 hover:text-[#556B2F] hover:bg-stone-100 rounded-full transition-colors"
              title="Buscar prendas"
              aria-label="Buscar prendas"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Shopping Bag Icon with Badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-stone-600 hover:text-[#556B2F] hover:bg-stone-100 rounded-full transition-colors"
              title="Ver mi bolsa"
              aria-label="Ver mi bolsa de compras"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#F4C542] text-[#333333] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Desktop Contact button */}
            <Link
              to="/contactanos"
              className="hidden lg:inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-full btn-primary"
            >
              <Phone className="w-4 h-4" />
              <span>Contáctanos</span>
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-stone-700 hover:text-[#556B2F] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-stone-200 overflow-hidden"
          >
            <div className="px-5 py-4 space-y-3">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block text-base font-medium py-2 border-b border-stone-50 ${
                      isActive ? 'text-[#556B2F] font-semibold' : 'text-stone-800 hover:text-[#556B2F]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-2">
                <Link
                  to="/contactanos"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center flex justify-center items-center space-x-2 px-5 py-3 text-sm font-medium rounded-full btn-primary"
                >
                  <Phone className="w-4 h-4" />
                  <span>Contáctanos</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

