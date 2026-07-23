import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Product, CartItem } from './types';
import { PRODUCTS } from './data/catalog';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BackToTop } from './components/BackToTop';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { AnimatePresence } from 'motion/react';

// Pages
import { HomePage } from './pages/HomePage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('girasoles_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Initial loader timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('girasoles_cart', JSON.stringify(cartItems));
    } catch {
      // Ignore storage error
    }
  }, [cartItems]);

  // Cart operations
  const handleAddToCart = (product: Product, size: string) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { product, selectedSize: size, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, size: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId && item.selectedSize === size) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedSize === size))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#FFFFFF] text-[#333333] font-sans relative antialiased selection:bg-[#F4C542] selection:text-[#333333]">
        
        {/* Initial Loader */}
        <AnimatePresence>
          {loading && <Loader />}
        </AnimatePresence>

        {/* Main Application Layout */}
        {!loading && (
          <>
            {/* Fixed Header Navbar */}
            <Navbar
              cartCount={totalCartCount}
              onOpenCart={() => setIsCartOpen(true)}
              onSearchClick={() => setIsSearchOpen(true)}
            />

            {/* Main Multi-Page Route Content */}
            <main>
              <Routes>
                {/* 1. INICIO (Home Page) */}
                <Route
                  path="/"
                  element={
                    <HomePage
                      products={PRODUCTS}
                      onQuickView={(prod) => setQuickViewProduct(prod)}
                      onAddToCart={handleAddToCart}
                    />
                  }
                />

                {/* 2. GALERÍA (Gallery Catalog Page) */}
                <Route
                  path="/galeria"
                  element={
                    <GalleryPage
                      products={PRODUCTS}
                      onQuickView={(prod) => setQuickViewProduct(prod)}
                      onAddToCart={handleAddToCart}
                      searchQuery={searchQuery}
                      setSearchQuery={setSearchQuery}
                    />
                  }
                />

                {/* 3. SOBRE NOSOTROS (About Us Page) */}
                <Route path="/sobre-nosotros" element={<AboutPage />} />

                {/* 4. CONTÁCTANOS (Contact, WhatsApp, Map & Form Page) */}
                <Route path="/contactanos" element={<ContactPage />} />

                {/* Fallback route */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            {/* Footer */}
            <Footer />

            {/* Floating Action Buttons */}
            <FloatingWhatsApp />
            <BackToTop />

            {/* Modals & Drawers */}
            <QuickViewModal
              product={quickViewProduct}
              onClose={() => setQuickViewProduct(null)}
              onAddToCart={handleAddToCart}
            />

            <CartDrawer
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              items={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
            />

            <SearchModal
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
              products={PRODUCTS}
              onSelectProduct={(prod) => setQuickViewProduct(prod)}
            />
          </>
        )}

      </div>
    </Router>
  );
}

