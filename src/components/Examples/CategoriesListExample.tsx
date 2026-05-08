'use client';

import { useApiCall } from '@/hooks/useApiCall';
import { apiService } from '@/services/apiService';
import { ErrorState } from '@/components/ErrorState';
import { Skeleton } from '@/components/Skeleton';

/**
 * EJEMPLO: Cómo usar la nueva capa de servicios
 *
 * Este componente demuestra el patrón correcto:
 * 1. Usar useApiCall hook para manejar estados
 * 2. Mostrar Skeleton durante carga
 * 3. Mostrar ErrorState con opción de reintentar si falla
 * 4. Renderizar datos si todo es exitoso
 */
export function CategoriesListExample() {
  const { data: categories, isLoading, error, retry } = useApiCall(
    () => apiService.getCategories(),
    [] // Las dependencias se repiten en useEffect dentro del hook
  );

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        message={error.message}
        onRetry={retry}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {categories?.map((category) => (
        <div
          key={category}
          className="p-4 rounded-lg bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 border border-gray-200 dark:border-slate-700 hover:shadow-md transition"
        >
          <p className="font-semibold text-slate-900 dark:text-slate-100 capitalize">
            {category}
          </p>
        </div>
      ))}
    </div>
  );
}
