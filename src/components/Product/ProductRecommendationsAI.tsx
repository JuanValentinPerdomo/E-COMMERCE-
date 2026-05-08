'use client';

import Link from 'next/link';
import { Product } from '@/types';
import { useProductRecommendations } from '@/hooks/useProductRecommendations';
import { useCartStore } from '@/store/cartStore';

interface ProductRecommendationsProps {
  currentProductId: number;
  products: Product[];
}

export function ProductRecommendationsAI({
  currentProductId,
  products,
}: ProductRecommendationsProps) {
  const currentProduct = products.find(p => p.id === currentProductId);

  if (!currentProduct) return null;

  const { recommendations, message, isLoading, getReasonFor } =
    useProductRecommendations(currentProduct, products);

  const addItem = useCartStore((state) => state.addItem);

  if (isLoading || recommendations.length === 0) {
    return null;
  }

  return (
    <section className="mt-16 pt-12 border-t border-gray-200 dark:border-slate-700">
      {/* Encabezado con IA indicator */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            {message}
          </h2>
          <p className="text-gray-600 dark:text-slate-400 text-sm">
            Seleccionados con IA basados en tu búsqueda
          </p>
        </div>
        <div className="text-4xl">🤖</div>
      </div>

      {/* Recomendaciones en grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((product) => (
          <div
            key={product.id}
            className="group bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            {/* Imagen */}
            <Link href={`/products/${product.id}`}>
              <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-700 dark:to-slate-800 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-cyan-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  ${product.price}
                </div>
              </div>
            </Link>

            {/* Contenido */}
            <div className="p-4 flex-1 flex flex-col">
              <Link href={`/products/${product.id}`}>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 hover:text-cyan-600 dark:hover:text-cyan-400 transition mb-2 cursor-pointer">
                  {product.title}
                </h3>
              </Link>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-yellow-500 text-sm">⭐ {product.rating.rate}</span>
                <span className="text-gray-500 dark:text-slate-400 text-xs">
                  ({product.rating.count})
                </span>
              </div>

              {/* Razón de recomendación */}
              <p className="text-xs text-gray-600 dark:text-slate-400 mb-4 flex-1">
                💡 {getReasonFor(product)}
              </p>

              {/* Botón agregar al carrito */}
              <button
                onClick={() => addItem(product, 1)}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-2 rounded-lg transition-all duration-200 active:scale-95"
              >
                Agregar al carrito
              </button>

              {/* Link a producto */}
              <Link
                href={`/products/${product.id}`}
                className="text-center text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 text-sm font-medium mt-3 transition"
              >
                Ver detalles →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Footer informativo */}
      <div className="mt-8 p-4 bg-blue-50 dark:bg-slate-800 rounded-lg border border-blue-200 dark:border-slate-700">
        <p className="text-sm text-gray-700 dark:text-slate-300">
          <span className="font-semibold">✨ Nota:</span> Estas recomendaciones se generan analizando
          la categoría, precio y ratings. Mientras explores, aprenderemos tus preferencias.
        </p>
      </div>
    </section>
  );
}
