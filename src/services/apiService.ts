import { Product, ApiError } from '@/types';

const BASE_URL = 'https://fakestoreapi.com';

export class ApiServiceError extends Error {
  constructor(public message: string, public code?: string) {
    super(message);
    this.name = 'ApiServiceError';
  }
}

export const apiService = {
  async getProducts(): Promise<Product[]> {
    try {
      const response = await fetch(`${BASE_URL}/products`);
      if (!response.ok) {
        throw new ApiServiceError(`Error fetching products: ${response.statusText}`, 'FETCH_ERROR');
      }
      return response.json();
    } catch (error) {
      if (error instanceof ApiServiceError) throw error;
      throw new ApiServiceError(
        'Failed to load products. Please check your connection.',
        'NETWORK_ERROR'
      );
    }
  },

  async getProductById(id: number): Promise<Product> {
    try {
      const response = await fetch(`${BASE_URL}/products/${id}`);
      if (!response.ok) {
        throw new ApiServiceError(`Product not found`, 'NOT_FOUND');
      }
      return response.json();
    } catch (error) {
      if (error instanceof ApiServiceError) throw error;
      throw new ApiServiceError('Failed to load product details.', 'NETWORK_ERROR');
    }
  },

  async getProductsByCategory(category: string): Promise<Product[]> {
    try {
      const response = await fetch(`${BASE_URL}/products/category/${category}`);
      if (!response.ok) {
        throw new ApiServiceError(`Error fetching category: ${response.statusText}`, 'FETCH_ERROR');
      }
      return response.json();
    } catch (error) {
      if (error instanceof ApiServiceError) throw error;
      throw new ApiServiceError('Failed to load category products.', 'NETWORK_ERROR');
    }
  },

  async getCategories(): Promise<string[]> {
    try {
      const response = await fetch(`${BASE_URL}/products/categories`);
      if (!response.ok) {
        throw new ApiServiceError(`Error fetching categories: ${response.statusText}`, 'FETCH_ERROR');
      }
      return response.json();
    } catch (error) {
      if (error instanceof ApiServiceError) throw error;
      throw new ApiServiceError('Failed to load categories.', 'NETWORK_ERROR');
    }
  },
};
