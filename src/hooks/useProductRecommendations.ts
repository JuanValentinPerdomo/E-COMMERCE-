'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/types';
import { useProductViewStore } from '@/store/productViewStore';
import { aiRecommendationService } from '@/services/aiRecommendationService';

interface UseProductRecommendationsResult {
  recommendations: Product[];
  message: string;
  isLoading: boolean;
  getReasonFor: (product: Product) => string;
}

export function useProductRecommendations(
  currentProduct: Product,
  allProducts: Product[]
): UseProductRecommendationsResult {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const addToRecentlyViewed = useProductViewStore(
    (state) => state.addToRecentlyViewed
  );

  useEffect(() => {
    const loadRecommendations = async () => {
      setIsLoading(true);
      try {
        // Agregar a historial
        addToRecentlyViewed(currentProduct);

        // Obtener recomendaciones (con pequeño delay para simular procesamiento de IA)
        await new Promise(resolve => setTimeout(resolve, 300));

        const recommended = await aiRecommendationService.getRecommendedProducts(
          currentProduct,
          allProducts,
          3
        );

        const msg = aiRecommendationService.generateRecommendationMessage(
          currentProduct,
          recommended
        );

        setRecommendations(recommended);
        setMessage(msg);
      } finally {
        setIsLoading(false);
      }
    };

    loadRecommendations();
  }, [currentProduct.id, allProducts.length, addToRecentlyViewed]);

  const getReasonFor = (product: Product) => {
    return aiRecommendationService.generateRecommendationReason(
      product,
      currentProduct
    );
  };

  return {
    recommendations,
    message,
    isLoading,
    getReasonFor,
  };
}
