'use client';

import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, quantity);
    setQuantity(1);
  };

  const handleCardClick = () => {
    router.push(`/products/${product.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-white dark:bg-slate-800 rounded-xl shadow-md dark:shadow-slate-900/50 overflow-hidden hover:shadow-xl dark:hover:shadow-lg hover:scale-105 transition-all duration-300 border border-gray-100 dark:border-slate-700 cursor-pointer">
      <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain p-4"
        />
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
          {product.title}
        </h3>
        <p className="text-gray-600 dark:text-slate-400 text-xs line-clamp-2">{product.description}</p>
        <div className="flex items-center gap-2">
          <span className="text-yellow-500">⭐ {product.rating.rate}</span>
          <span className="text-gray-500 dark:text-slate-400 text-xs">({product.rating.count})</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            ${product.price}
          </span>
          <span className="text-gray-500 dark:text-slate-400 text-xs px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded-full capitalize">
            {product.category}
          </span>
        </div>
        <div className="flex gap-2 pt-2">
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => {
              e.stopPropagation();
              setQuantity(parseInt(e.target.value) || 1);
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-16 border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg px-2 py-2 text-center text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-2 rounded-lg font-semibold transition-all duration-200 active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
