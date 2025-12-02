import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative bg-white flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Quick Add Overlay */}
        <button 
          onClick={() => onAddToCart(product)}
          className="absolute bottom-4 right-4 p-3 bg-white/90 backdrop-blur text-stone-900 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-rose-500 hover:text-white"
          aria-label="Add to cart"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Info */}
      <div className="pt-4 pb-2 flex-grow flex flex-col">
        <p className="text-xs text-stone-500 uppercase tracking-wider mb-1">{product.category}</p>
        <h3 className="font-serif text-lg text-stone-900 mb-1 group-hover:text-rose-900 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-stone-600 mb-3 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-medium text-stone-900">
            ₩{product.price.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;