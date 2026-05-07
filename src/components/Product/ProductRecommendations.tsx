'use client';

import { Product } from '@/types';
import { ProductCard } from './ProductCard';

interface ProductRecommendationsProps {
  currentProductId: number;
  products: Product[];
}

export function ProductRecommendations({
  currentProductId,
  products,
}: ProductRecommendationsProps) {
  const currentProduct = products.find((p) => p.id === currentProductId);

  if (!currentProduct) return null;

  const recommendations = products
    .filter(
      (p) =>
        p.category === currentProduct.category &&
        p.id !== currentProductId
    )
    .slice(0, 3);

  if (recommendations.length === 0) return null;

  return (
    <div className="mt-16 pt-12 border-t border-gray-200 dark:border-slate-700">
      <div className="mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">
          You Might Also Like
        </h2>
        <p className="text-gray-600 dark:text-slate-400">Based on the {currentProduct.category} category</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
