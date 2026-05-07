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
    <div className="mt-12 pt-12 border-t">
      <h2 className="text-2xl font-bold mb-6 text-slate-900">
        También te puede interesar
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
