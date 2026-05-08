import { Product, HttpError } from '@/types';
import { httpClient } from './httpClient';

export const apiService = {
  async getProducts(): Promise<Product[]> {
    return httpClient.get<Product[]>('/products');
  },

  async getProductById(id: number): Promise<Product> {
    return httpClient.get<Product>(`/products/${id}`);
  },

  async getProductsByCategory(category: string): Promise<Product[]> {
    return httpClient.get<Product[]>(`/products/category/${category}`);
  },

  async getCategories(): Promise<string[]> {
    return httpClient.get<string[]>('/products/categories');
  },
} as const;

export { HttpError } from '@/types';

