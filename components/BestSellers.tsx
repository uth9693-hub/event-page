import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';

interface BestSellersProps {
  onAddToCart: (product: Product) => void;
}

const BestSellers: React.FC<BestSellersProps> = ({ onAddToCart }) => {
  // 베스트 셀러 데이터: 앞에서부터 8개의 상품을 선정하여 롤링
  const bestSellers = PRODUCTS.slice(0, 8);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // 화면에 3개씩 보여주기 설정
  const itemsToShow = 3;
  
  // 부드러운 이동을 위한 인덱스 범위 설정
  const maxIndex = bestSellers.length - itemsToShow;

  // 자동 롤링 (Auto-play)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      handleNext();
    }, 4000); // 4초마다 이동

    return () => clearInterval(interval);
  }, [currentIndex, isPaused, maxIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => {
      // 마지막에 도달하면 처음으로 루프
      if (prev >= maxIndex) return 0;
      return prev + 1;
    });
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => {
      // 처음에 도달하면 마지막으로 루프
      if (prev === 0) return maxIndex;
      return prev - 1;
    });
  };

  return (
    <div className="py-24 bg-stone-50 border-b border-stone-100 relative group">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-rose-500 text-sm font-bold tracking-widest uppercase mb-2 block animate-pulse">
            Weekly Highlight
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900">Best Sellers</h2>
          <p className="text-stone-500 mt-2">이번 주 고객님들이 가장 사랑한 베스트 컬렉션</p>
        </div>

        {/* Carousel Area */}
        <div 
          className="relative px-8 md:px-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Buttons (Simple Side Arrows) */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 text-stone-400 hover:text-stone-900 transition-colors focus:outline-none"
            aria-label="Previous"
          >
            <ChevronLeft size={32} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 text-stone-400 hover:text-stone-900 transition-colors focus:outline-none"
            aria-label="Next"
          >
            <ChevronRight size={32} />
          </button>

          {/* Slider Container */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ 
                transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)`,
              }}
            >
              {bestSellers.map((product) => (
                <div 
                  key={product.id} 
                  className="w-full md:w-1/3 flex-shrink-0 px-4"
                  style={{ width: `${100 / itemsToShow}%` }} // 항상 3등분 너비 유지
                >
                  {/* Simplified Product Card for Carousel */}
                  <div className="bg-white group/card relative h-full flex flex-col items-center text-center pb-6 hover:shadow-lg transition-all duration-300 border border-stone-100">
                    <div className="relative w-full aspect-[4/5] overflow-hidden bg-stone-100 mb-4">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-700"
                      />
                      <button 
                        onClick={() => onAddToCart(product)}
                        className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full text-stone-900 shadow-sm opacity-0 translate-y-2 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-300 hover:bg-rose-500 hover:text-white"
                      >
                        <ShoppingBag size={18} />
                      </button>
                    </div>
                    <div className="px-4 w-full">
                      <p className="text-xs text-stone-500 uppercase tracking-wider mb-1">{product.category}</p>
                      <h3 className="font-serif text-lg text-stone-900 mb-2 truncate w-full">{product.name}</h3>
                      <p className="text-stone-900 font-medium">₩{product.price.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BestSellers;