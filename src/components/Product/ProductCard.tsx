'use client';

import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setQuantity(1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="relative h-48 bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain p-4"
        />
      </div>
      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-sm hover:text-cyan-600 transition truncate">
            {product.title}
          </h3>
        </Link>
        <p className="text-gray-600 text-xs my-2 line-clamp-2">{product.description}</p>
        <div className="flex items-center gap-2 my-2">
          <span className="text-yellow-500">⭐ {product.rating.rate}</span>
          <span className="text-gray-500 text-xs">({product.rating.count})</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-cyan-600">${product.price}</span>
          <span className="text-gray-500 text-xs">{product.category}</span>
        </div>
        <div className="flex gap-2">
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            className="w-16 border rounded px-2 py-1 text-center"
          />
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
