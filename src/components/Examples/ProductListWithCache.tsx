'use client';

import { useProductCache } from '@/hooks/useProductCache';
import { apiService } from '@/services/apiService';
import { ErrorState } from '@/components/ErrorState';
import { Skeleton } from '@/components/Skeleton';

/**
 * EJEMPLO: Componente que usa caché inteligente
 *
 * Comportamiento:
 * 1. Primera carga → Muestra Skeleton, trae de API, guarda en caché
 * 2. Segunda carga (mismo día) → Muestra datos del caché al instante
 * 3. Si expira (5 min) → Vuelve a traer de API automáticamente
 * 4. Sin conexión → Intenta usar caché, si no hay, muestra error
 */
export function ProductListWithCache() {
  const { data: products, isLoading, error, isCached, retry } = useProductCache(
    () => apiService.getProducts(),
    'products-list' // Clave única para este caché
  );

  if (isLoading && !isCached) {
    return (
      <div>
        <p className="text-sm text-slate-500 mb-4">Cargando productos...</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error && !isCached) {
    return (
      <ErrorState
        message={error.message}
        onRetry={retry}
      />
    );
  }

  return (
    <div>
      {/* Badge indicador de caché */}
      {isCached && (
        <div className="mb-4 inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm font-medium">
          ⚡ Desde caché
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products?.map(product => (
          <div
            key={product.id}
            className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700 hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-40 object-contain mb-3"
            />
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 line-clamp-2">
              {product.title}
            </h3>
            <p className="text-cyan-600 dark:text-cyan-400 font-bold mt-2">
              ${product.price.toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
