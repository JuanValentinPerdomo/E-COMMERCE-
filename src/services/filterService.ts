import { Product } from '@/types';

export type SortOption = 'price-asc' | 'price-desc' | 'rating' | 'newest';

export interface FilterOptions {
  searchTerm?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sort?: SortOption;
}

interface PaginatedResult<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export const filterService = {
  /**
   * Filtra productos según criterios
   */
  filterProducts(products: Product[], options: FilterOptions): Product[] {
    let filtered = [...products];

    // 1. Filtrar por término de búsqueda
    if (options.searchTerm) {
      const term = options.searchTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      );
    }

    // 2. Filtrar por categoría
    if (options.category && options.category !== 'all') {
      filtered = filtered.filter((p) => p.category === options.category);
    }

    // 3. Filtrar por rango de precio
    if (options.minPrice !== undefined) {
      filtered = filtered.filter((p) => p.price >= options.minPrice!);
    }
    if (options.maxPrice !== undefined) {
      filtered = filtered.filter((p) => p.price <= options.maxPrice!);
    }

    // 4. Filtrar por rating mínimo
    if (options.minRating !== undefined) {
      filtered = filtered.filter((p) => p.rating.rate >= options.minRating!);
    }

    // 5. Ordenar
    filtered = this.sortProducts(filtered, options.sort);

    return filtered;
  },

  /**
   * Ordena productos según el criterio
   */
  sortProducts(products: Product[], sort?: SortOption): Product[] {
    const sorted = [...products];

    switch (sort) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);

      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);

      case 'rating':
        return sorted.sort((a, b) => b.rating.rate - a.rating.rate);

      case 'newest':
        // En FakeStore no hay fecha, así que simplemente mantener orden
        return sorted;

      default:
        return sorted;
    }
  },

  /**
   * Pagina los productos
   */
  paginateProducts<T>(
    items: T[],
    page: number = 1,
    itemsPerPage: number = 12
  ): PaginatedResult<T> {
    const totalItems = items.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    // Validar página
    const validPage = Math.max(1, Math.min(page, totalPages || 1));

    const startIndex = (validPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedItems = items.slice(startIndex, endIndex);

    return {
      items: paginatedItems,
      totalItems,
      totalPages,
      currentPage: validPage,
      itemsPerPage,
      hasNextPage: validPage < totalPages,
      hasPrevPage: validPage > 1,
    };
  },

  /**
   * Obtiene el rango de precios disponibles
   */
  getPriceRange(products: Product[]): { min: number; max: number } {
    if (products.length === 0) {
      return { min: 0, max: 0 };
    }

    const prices = products.map((p) => p.price);
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices)),
    };
  },

  /**
   * Obtiene ratings disponibles
   */
  getAvailableRatings(products: Product[]): number[] {
    const ratings = new Set(products.map((p) => Math.round(p.rating.rate * 10) / 10));
    return Array.from(ratings).sort((a, b) => b - a);
  },
};
