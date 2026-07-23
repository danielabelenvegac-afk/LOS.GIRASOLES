import React, { useState } from 'react';
import { Product } from '../types';
import { X, ShoppingBag, MessageCircle, ShieldCheck, Tag, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.size[0] || 'M');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWhatsAppInquiry = () => {
    const text = `Hola Los Girasoles, me interesa consultar disponibilidad de la prenda:\n\n📌 *${product.name}*\nBrand: ${product.brand}\nPrecio: $${product.price.toFixed(2)} USD\nTalla: ${selectedSize}\nClasificación: ${product.condition}\nCalidad: ${product.quality}`;
    window.open(`https://wa.me/593980447948?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-3xl w-full relative border border-stone-200 my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full transition-colors"
            title="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Image Column */}
            <div className="relative aspect-[3/4] bg-stone-100 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                <span className={`px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                  product.condition === 'Nuevo'
                    ? 'bg-[#556B2F] text-white'
                    : product.condition === 'Seminuevo'
                    ? 'bg-[#F4C542] text-[#333333]'
                    : 'bg-stone-800 text-stone-100'
                }`}>
                  {product.condition}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide bg-stone-900/80 backdrop-blur-xs text-amber-300 border border-amber-400/30">
                  Calidad {product.quality}
                </span>
              </div>
            </div>

            {/* Details Column */}
            <div className="p-6 sm:p-8 flex flex-col justify-between bg-[#FDFBF7]">
              
              <div>
                <span className="text-xs font-bold text-[#6B8E23] uppercase tracking-wider">
                  {product.brand}
                </span>

                <h3 className="font-heading font-bold text-2xl text-stone-900 mt-1 leading-snug">
                  {product.name}
                </h3>

                <div className="flex items-baseline space-x-3 mt-3">
                  <span className="text-2xl font-extrabold text-[#556B2F]">
                    ${product.price.toFixed(2)} USD
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-stone-400 line-through">
                      ${product.originalPrice.toFixed(2)} USD
                    </span>
                  )}
                </div>

                <p className="text-stone-600 text-sm mt-4 leading-relaxed">
                  {product.description}
                </p>

                {/* Classification, Quality, Material & Color details */}
                <div className="mt-4 pt-3 border-t border-stone-200/60 text-xs text-stone-600 space-y-1">
                  <p><span className="font-semibold text-stone-800">Clasificación:</span> {product.condition}</p>
                  <p><span className="font-semibold text-stone-800">Nivel de Calidad:</span> {product.quality}</p>
                  <p><span className="font-semibold text-stone-800">Color:</span> {product.color}</p>
                  <p><span className="font-semibold text-stone-800">Composición:</span> {product.material}</p>
                </div>

                {/* Size Selector */}
                <div className="mt-5">
                  <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-2">
                    Selecciona Talla:
                  </label>
                  <div className="flex items-center space-x-2">
                    {product.size.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          selectedSize === sz
                            ? 'bg-[#556B2F] text-white shadow-xs'
                            : 'bg-white border border-stone-300 text-stone-700 hover:border-[#556B2F]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 space-y-3">
                <button
                  onClick={handleAdd}
                  className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 transition-all ${
                    added
                      ? 'bg-emerald-600 text-white'
                      : 'btn-primary'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>¡Añadido a tu bolsa!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>Añadir a mi bolsa</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleWhatsAppInquiry}
                  className="w-full py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Consultar prenda por WhatsApp</span>
                </button>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
