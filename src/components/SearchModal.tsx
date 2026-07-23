import React, { useState } from 'react';
import { Product } from '../types';
import { Search, X, Eye, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.color.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full border border-stone-200"
        >
          {/* Header Bar */}
          <div className="p-4 sm:p-6 border-b border-stone-100 flex items-center space-x-3 bg-[#FDFBF7]">
            <Search className="w-5 h-5 text-stone-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Escribe lo que buscas (ej. 'Chaqueta', 'GAP', 'Jeans')..."
              className="w-full bg-transparent text-stone-800 text-sm sm:text-base focus:outline-none"
            />
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-stone-200 text-stone-500"
              aria-label="Cerrar búsqueda"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-96 overflow-y-auto p-4 space-y-3 bg-white">
            {!query.trim() ? (
              <div className="text-center py-8 text-stone-400 text-xs">
                Empieza a escribir para buscar prendas en nuestro catálogo.
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-8 text-stone-500 text-sm">
                No encontramos prendas que coincidan con "<span className="font-semibold">{query}</span>".
              </div>
            ) : (
              filtered.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="p-3 rounded-2xl hover:bg-[#FDFBF7] border border-transparent hover:border-stone-200 flex items-center space-x-4 cursor-pointer transition-colors group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-14 h-16 object-cover rounded-xl bg-stone-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold text-[#6B8E23]">
                      {product.brand}
                    </span>
                    <h4 className="font-heading font-bold text-stone-900 text-sm truncate group-hover:text-[#556B2F]">
                      {product.name}
                    </h4>
                    <p className="text-xs text-stone-500 truncate">
                      Tallas: {product.size.join(', ')} • {product.condition}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-extrabold text-[#556B2F] text-sm block">
                      ${product.price.toFixed(2)} USD
                    </span>
                    <span className="text-[10px] text-stone-400 group-hover:text-[#556B2F] inline-flex items-center space-x-1">
                      <span>Ver</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
