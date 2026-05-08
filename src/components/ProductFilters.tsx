'use client';

import { useState } from 'react';
import { FilterOptions, SortOption } from '@/services/filterService';

interface ProductFiltersProps {
  categories: string[];
  priceRange: { min: number; max: number };
  onFiltersChange: {
    search: (term: string) => void;
    category: (cat: string) => void;
    priceRange: (min: number, max: number) => void;
    minRating: (rating: number) => void;
    sort: (sort: SortOption) => void;
    reset: () => void;
  };
  currentFilters: FilterOptions & { page: number };
  isLoading?: boolean;
}

export function ProductFilters({
  categories,
  priceRange,
  onFiltersChange,
  currentFilters,
  isLoading = false,
}: ProductFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [localMinPrice, setLocalMinPrice] = useState(
    currentFilters.minPrice ?? priceRange.min
  );
  const [localMaxPrice, setLocalMaxPrice] = useState(
    currentFilters.maxPrice ?? priceRange.max
  );

  const handlePriceChange = (min: number, max: number) => {
    setLocalMinPrice(min);
    setLocalMaxPrice(max);
    onFiltersChange.priceRange(min, max);
  };

  return (
    <div className="space-y-4">
      {/* Búsqueda */}
      <div>
        <label className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
          🔍 Buscar
        </label>
        <input
          type="text"
          placeholder="Buscar por nombre o descripción..."
          defaultValue={currentFilters.searchTerm ?? ''}
          onChange={(e) => onFiltersChange.search(e.target.value)}
          disabled={isLoading}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
        />
      </div>

      {/* Filtros principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Categoría */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
            📦 Categoría
          </label>
          <select
            value={currentFilters.category ?? 'all'}
            onChange={(e) => onFiltersChange.category(e.target.value)}
            disabled={isLoading}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
          >
            <option value="all">Todas las categorías</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Ordenar */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
            📊 Ordenar por
          </label>
          <select
            value={currentFilters.sort ?? 'newest'}
            onChange={(e) => onFiltersChange.sort(e.target.value as SortOption)}
            disabled={isLoading}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
          >
            <option value="newest">Más nuevos</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
            <option value="rating">Mejor valorados</option>
          </select>
        </div>
      </div>

      {/* Botón para expandir filtros avanzados */}
      <button
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 text-sm font-semibold flex items-center gap-1 transition"
      >
        {showAdvanced ? '▼' : '▶'} Filtros avanzados
      </button>

      {/* Filtros avanzados */}
      {showAdvanced && (
        <div className="bg-gray-50 dark:bg-slate-800 rounded-lg p-4 space-y-4 border border-gray-200 dark:border-slate-700">
          {/* Rango de precio */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
              💰 Rango de precio
            </label>

            <div className="flex items-center gap-4">
              <input
                type="range"
                min={priceRange.min}
                max={priceRange.max}
                value={localMinPrice}
                onChange={(e) =>
                  handlePriceChange(parseInt(e.target.value), localMaxPrice)
                }
                disabled={isLoading}
                className="flex-1 h-2 bg-gray-300 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer disabled:opacity-50"
              />
              <input
                type="range"
                min={priceRange.min}
                max={priceRange.max}
                value={localMaxPrice}
                onChange={(e) =>
                  handlePriceChange(localMinPrice, parseInt(e.target.value))
                }
                disabled={isLoading}
                className="flex-1 h-2 bg-gray-300 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer disabled:opacity-50"
              />
            </div>

            <div className="flex gap-2 mt-2">
              <div className="flex-1">
                <label className="text-xs text-gray-600 dark:text-slate-400">
                  Mín
                </label>
                <input
                  type="number"
                  value={localMinPrice}
                  onChange={(e) =>
                    handlePriceChange(parseInt(e.target.value), localMaxPrice)
                  }
                  disabled={isLoading}
                  className="w-full px-3 py-2 rounded border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 text-sm disabled:opacity-50"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-gray-600 dark:text-slate-400">
                  Máx
                </label>
                <input
                  type="number"
                  value={localMaxPrice}
                  onChange={(e) =>
                    handlePriceChange(localMinPrice, parseInt(e.target.value))
                  }
                  disabled={isLoading}
                  className="w-full px-3 py-2 rounded border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 text-sm disabled:opacity-50"
                />
              </div>
            </div>

            <div className="text-xs text-gray-600 dark:text-slate-400 mt-2">
              ${localMinPrice} - ${localMaxPrice}
            </div>
          </div>

          {/* Rating mínimo */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
              ⭐ Rating mínimo
            </label>

            <div className="flex gap-2">
              {[3.0, 3.5, 4.0, 4.5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => onFiltersChange.minRating(rating)}
                  disabled={isLoading}
                  className={`px-3 py-2 rounded font-semibold text-sm transition disabled:opacity-50 ${
                    currentFilters.minRating === rating
                      ? 'bg-cyan-500 text-white'
                      : 'bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 hover:border-cyan-500 dark:hover:border-cyan-500'
                  }`}
                >
                  {rating}+
                </button>
              ))}
              <button
                onClick={() => onFiltersChange.minRating(0)}
                disabled={isLoading}
                className={`px-3 py-2 rounded font-semibold text-sm transition disabled:opacity-50 ${
                  currentFilters.minRating === undefined ||
                  currentFilters.minRating === 0
                    ? 'bg-cyan-500 text-white'
                    : 'bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 hover:border-cyan-500 dark:hover:border-cyan-500'
                }`}
              >
                Todos
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Botón para resetear */}
      <button
        onClick={onFiltersChange.reset}
        disabled={
          isLoading ||
          (!currentFilters.searchTerm &&
            currentFilters.category === undefined &&
            currentFilters.minPrice === undefined &&
            currentFilters.maxPrice === undefined &&
            currentFilters.minRating === undefined &&
            currentFilters.sort === undefined)
        }
        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-gray-50 dark:hover:bg-slate-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        🔄 Limpiar filtros
      </button>
    </div>
  );
}
