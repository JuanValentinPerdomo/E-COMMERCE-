import { create } from 'zustand';
import { Product } from '@/types';

interface ProductViewStore {
  lastViewedProduct: Product | null;
  setLastViewedProduct: (product: Product) => void;
  recentlyViewed: Product[];
  addToRecentlyViewed: (product: Product) => void;
}

export const useProductViewStore = create<ProductViewStore>((set) => ({
  lastViewedProduct: null,
  setLastViewedProduct: (product: Product) => {
    set({ lastViewedProduct: product });
  },
  recentlyViewed: [],
  addToRecentlyViewed: (product: Product) => {
    set((state) => {
      // Evitar duplicados, agregar al inicio
      const filtered = state.recentlyViewed.filter(p => p.id !== product.id);
      return {
        recentlyViewed: [product, ...filtered].slice(0, 10) // Guardar últimos 10
      };
    });
  },
}));
