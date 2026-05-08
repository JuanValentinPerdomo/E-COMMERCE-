'use client';

import { useState, useCallback, useEffect } from 'react';
import { Product } from '@/types';
import { apiService, HttpError } from '@/services/apiService';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

interface UseCacheState<T> {
  data: T | null;
  isLoading: boolean;
  error: HttpError | null;
  isCached: boolean;
}

const CACHE_DURATION_MS = 5 * 60 * 1000; // 5 minutos

// En memoria - simple pero rápido
const memoryCache = new Map<string, CacheEntry<any>>();

export function useProductCache(
  fetchFn: () => Promise<Product[]>,
  cacheKey: string,
  cacheDuration = CACHE_DURATION_MS
) {
  const [state, setState] = useState<UseCacheState<Product[]>>({
    data: null,
    isLoading: true,
    error: null,
    isCached: false,
  });

  const getCachedData = useCallback((): {
    data: Product[];
    isCached: boolean;
  } | null => {
    const cached = memoryCache.get(cacheKey);

    if (!cached) return null;

    const isExpired = Date.now() - cached.timestamp > cacheDuration;

    if (isExpired) {
      memoryCache.delete(cacheKey);
      return null;
    }

    return {
      data: cached.data,
      isCached: true,
    };
  }, [cacheKey, cacheDuration]);

  const setCacheData = useCallback((data: Product[]) => {
    memoryCache.set(cacheKey, {
      data,
      timestamp: Date.now(),
    });
  }, [cacheKey]);

  const retry = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const data = await fetchFn();
      setCacheData(data);
      setState({
        data,
        isLoading: false,
        error: null,
        isCached: false, // Recién traído de la API
      });
    } catch (err) {
      const error = err instanceof HttpError ? err : new HttpError(
        'Unknown error',
        'UNKNOWN_ERROR'
      );
      setState({
        data: null,
        isLoading: false,
        error,
        isCached: false,
      });
    }
  }, [fetchFn, setCacheData]);

  useEffect(() => {
    // Primero intentamos obtener del caché
    const cached = getCachedData();

    if (cached) {
      // Tenemos datos frescos en caché, usémoslos al instante
      setState({
        data: cached.data,
        isLoading: false,
        error: null,
        isCached: true,
      });
      return;
    }

    // Si no hay caché, traer de la API
    retry();
  }, [cacheKey]); // Solo ejecutar cuando cambien cacheKey

  return { ...state, retry };
}
