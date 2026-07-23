import React from 'react';
import { CartItem } from '../types';
import { X, ShoppingBag, Trash2, Plus, Minus, MessageCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckoutWhatsApp = () => {
    if (items.length === 0) return;

    let text = `🌻 *PEDIDO DE ROPA AMERICANA - LOS GIRASOLES*\n\nHola, me gustaría apartar/comprar las siguientes prendas:\n\n`;

    items.forEach((item, idx) => {
      text += `${idx + 1}. *${item.product.name}*\n   - Talla: ${item.selectedSize}\n   - Marca: ${item.product.brand}\n   - Clasificación: ${item.product.condition}\n   - Calidad: ${item.product.quality}\n   - Cantidad: ${item.quantity}\n   - Precio: $${(item.product.price * item.quantity).toFixed(2)} USD\n\n`;
    });

    text += `💰 *TOTAL APARTADO: $${total.toFixed(2)} USD*\n\nPor favor confirmenme disponibilidad para coordinar pago o cita en boutique.`;

    const url = `https://wa.me/593980447948?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-xs"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
          >
            
            {/* Header */}
            <div className="p-6 bg-[#556B2F] text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-6 h-6 text-[#F4C542]" />
                <div>
                  <h3 className="font-heading font-bold text-lg">Mi Bolsa de Estilos</h3>
                  <p className="text-xs text-stone-200">
                    {items.length} {items.length === 1 ? 'prenda seleccionada' : 'prendas seleccionadas'}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="text-white/80 hover:text-white p-1"
                aria-label="Cerrar bolsa"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Item List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FDFBF7]">
              {items.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h4 className="font-heading font-bold text-stone-800 text-lg">
                    Tu bolsa está vacía
                  </h4>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto">
                    Explora nuestra Galería de estilos y agrega tus prendas favoritas.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}`}
                    className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex gap-4 items-center"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-24 object-cover rounded-xl bg-stone-100 flex-shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <h4 className="font-heading font-bold text-stone-900 text-sm truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                          className="text-stone-400 hover:text-rose-500 ml-2"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-stone-500 mt-0.5">
                        Talla: <span className="font-bold text-stone-800">{item.selectedSize}</span> | {item.product.condition}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center space-x-2 bg-stone-100 rounded-lg p-1">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, -1)}
                            className="p-1 text-stone-600 hover:bg-white rounded transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-stone-800 px-1">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, 1)}
                            className="p-1 text-stone-600 hover:bg-white rounded transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-extrabold text-[#556B2F] text-sm">
                          ${(item.product.price * item.quantity).toFixed(2)} USD
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-stone-200 space-y-4">
                <div className="flex items-center justify-between text-stone-800 font-bold text-base">
                  <span>Total estimado:</span>
                  <span className="text-2xl font-extrabold text-[#556B2F]">
                    ${total.toFixed(2)} USD
                  </span>
                </div>

                <p className="text-[11px] text-stone-500 text-center">
                  Al enviar pedido por WhatsApp apartamos tus prendas para entrega o envío.
                </p>

                <button
                  onClick={handleCheckoutWhatsApp}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm flex items-center justify-center space-x-2 shadow-md transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Enviar Pedido por WhatsApp</span>
                </button>

                <button
                  onClick={onClearCart}
                  className="w-full text-center text-xs text-stone-400 hover:text-stone-600 underline"
                >
                  Vaciar mi bolsa
                </button>
              </div>
            )}

          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
