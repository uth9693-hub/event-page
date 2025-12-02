import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Shop from './pages/Shop';
import Advisor from './pages/Advisor';
import About from './pages/About';
import BestSellers from './components/BestSellers';
import { Product } from './types';
import { X, Check } from 'lucide-react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent: React.FC = () => {
  const [cart, setCart] = useState<Product[]>([]);
  const [toast, setToast] = useState<{show: boolean, message: string}>({show: false, message: ''});

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
    showToast(`${product.name}이(가) 장바구니에 담겼습니다.`);
  };

  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-stone-50">
      <ScrollToTop />
      <Navigation cartCount={cart.length} />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <BestSellers onAddToCart={addToCart} />
              <div id="shop-preview">
                <Shop onAddToCart={addToCart} />
              </div>
            </>
          } />
          <Route path="/shop" element={<Shop onAddToCart={addToCart} />} />
          <Route path="/advisor" element={<Advisor />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />

      {/* Toast Notification */}
      <div 
        className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ease-in-out ${
          toast.show ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-stone-900 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 min-w-[300px]">
          <div className="bg-green-500 rounded-full p-1">
            <Check size={12} className="text-white" />
          </div>
          <span className="text-sm font-medium flex-grow">{toast.message}</span>
          <button onClick={() => setToast({...toast, show: false})}>
            <X size={16} className="text-stone-400 hover:text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;