'use client';

import { useEffect, useState, useCallback } from 'react';
import { Product } from '@/types';
import { filterService, FilterOptions, SortOption } from '@/services/filterService';
import { useProductCache } from './useProductCache';
import { apiService } from '@/services/apiService';

interface UseFilteredProductsResult {
  products: Product[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  isLoading: boolean;
  error: any;
  retry: () => void;
  isCached: boolean;
  // Funciones de control
  goToPage: (page: number) => void;
  setSearchTerm: (term: string) => void;
  setCategory: (category: string) => void;
  setPriceRange: (min: number, max: number) => void;
  setMinRating: (rating: number) => void;
  setSort: (sort: SortOption) => void;
  resetFilters: () => void;
  // Estado actual de filtros
  filters: FilterOptions & { page: number };
  priceRange: { min: number; max: number };
}

export function useFilteredProducts(
  initialFilters: FilterOptions = {}
): UseFilteredProductsResult {
  // Obtener productos con caché
  const {
    data: allProducts,
    isLoading,
    error,
    retry,
    isCached
  } = useProductCache(
    () => apiService.getProducts(),
    'products-list'
  );

  // Estado de filtros y paginación
  const [filters, setFilters] = useState<FilterOptions & { page: number }>({
    ...initialFilters,
    page: 1,
  });

  // Productos filtrados
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [priceRange, setPriceRangeState] = useState({ min: 0, max: 1000 });
  const [paginatedResult, setPaginatedResult] = useState({
    items: [] as Product[],
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    itemsPerPage: 12,
    hasNextPage: false,
    hasPrevPage: false,
  });

  // Procesar filtros cuando cambian productos o filtros
  useEffect(() => {
    if (!allProducts || allProducts.length === 0) return;

    // 1. Actualizar rango de precios disponible
    const range = filterService.getPriceRange(allProducts);
    setPriceRangeState(range);

    // 2. Aplicar filtros
    const filtered = filterService.filterProducts(allProducts, filters);

    // 3. Paginar
    const paginated = filterService.paginateProducts(
      filtered,
      filters.page,
      12
    );

    setFilteredProducts(filtered);
    setPaginatedResult(paginated);
  }, [allProducts, filters]);

  // Funciones para actualizar filtros
  const goToPage = useCallback((page: number) => {
    setFilters((prev) => ({ ...prev, page }));
    // Scroll al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setSearchTerm = useCallback((term: string) => {
    setFilters((prev) => ({ ...prev, searchTerm: term, page: 1 }));
  }, []);

  const setCategory = useCallback((category: string) => {
    setFilters((prev) => ({ ...prev, category, page: 1 }));
  }, []);

  const setPriceRange = useCallback((min: number, max: number) => {
    setFilters((prev) => ({ ...prev, minPrice: min, maxPrice: max, page: 1 }));
  }, []);

  const setMinRating = useCallback((rating: number) => {
    setFilters((prev) => ({ ...prev, minRating: rating, page: 1 }));
  }, []);

  const setSort = useCallback((sort: SortOption) => {
    setFilters((prev) => ({ ...prev, sort, page: 1 }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({ page: 1 });
  }, []);

  return {
    products: paginatedResult.items,
    totalItems: paginatedResult.totalItems,
    totalPages: paginatedResult.totalPages,
    currentPage: paginatedResult.currentPage,
    isLoading,
    error,
    retry,
    isCached,
    goToPage,
    setSearchTerm,
    setCategory,
    setPriceRange,
    setMinRating,
    setSort,
    resetFilters,
    filters,
    priceRange,
  };
}
