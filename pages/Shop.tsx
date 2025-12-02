import React from 'react';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';

interface ShopProps {
  onAddToCart: (product: Product) => void;
}

const Shop: React.FC<ShopProps> = ({ onAddToCart }) => {
  return (
    <div className="pt-24 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-stone-900 mb-4">Collection</h2>
          <p className="text-stone-500 max-w-xl mx-auto">
            엄선된 원료와 최첨단 기술이 만나 탄생한 루미에르의 시그니처 컬렉션을 만나보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {PRODUCTS.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;