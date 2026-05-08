import { Product } from '@/types';

/**
 * Servicio de recomendaciones inteligentes usando lógica local.
 * (En producción, esto podría usar Claude API vía edge function)
 */

interface RecommendationScore {
  product: Product;
  score: number;
}

export const aiRecommendationService = {
  /**
   * Obtiene los 3 mejores productos recomendados basados en:
   * - Categoría (peso alto)
   * - Rango de precio similar (peso medio)
   * - Rating alto (peso bajo)
   */
  async getRecommendedProducts(
    currentProduct: Product,
    allProducts: Product[],
    limit: number = 3
  ): Promise<Product[]> {
    // Filtrar el producto actual
    const candidates = allProducts.filter(p => p.id !== currentProduct.id);

    // Calcular scores para cada producto
    const scoredProducts: RecommendationScore[] = candidates.map(product => {
      let score = 0;

      // 1. Mismo categoryía (40 puntos)
      if (product.category === currentProduct.category) {
        score += 40;
      }

      // 2. Precio similar ±30% (30 puntos)
      const priceDiff = Math.abs(product.price - currentProduct.price);
      const maxPriceDiff = currentProduct.price * 0.3;
      if (priceDiff <= maxPriceDiff) {
        score += 30 - (priceDiff / maxPriceDiff) * 30; // Graduado
      }

      // 3. Rating alto (20 puntos)
      if (product.rating.rate >= 4.0) {
        score += 20;
      } else if (product.rating.rate >= 3.5) {
        score += 10;
      }

      // 4. Boost si hay muchas reviews (10 puntos)
      if (product.rating.count > 100) {
        score += 10;
      }

      return { product, score };
    });

    // Ordenar por score y obtener los top N
    return scoredProducts
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(item => item.product);
  },

  /**
   * Genera un mensaje personalizado para las recomendaciones.
   * En producción, esto vendría de Claude API.
   */
  generateRecommendationMessage(
    currentProduct: Product,
    recommendations: Product[]
  ): string {
    const messages = [
      `Si te gustó "${currentProduct.title}", también te puede interesar...`,
      `Visitaste el ${currentProduct.category}. Mira estos similares...`,
      `Usuarios que vieron esto, también compraron...`,
      `Recomendados para ti basado en "${currentProduct.title.split(' ')[0]}"...`,
      `Completa tu compra con estos productos relacionados...`,
    ];

    return messages[Math.floor(Math.random() * messages.length)];
  },

  /**
   * Genera una descripción de por qué se recomienda cada producto.
   * En producción, vendría de Claude API.
   */
  generateRecommendationReason(
    product: Product,
    currentProduct: Product
  ): string {
    const reasons: string[] = [];

    if (product.category === currentProduct.category) {
      reasons.push(`Mismo ${currentProduct.category}`);
    }

    if (product.rating.rate >= 4.5) {
      reasons.push('Altamente valorado');
    }

    if (product.rating.count > 100) {
      reasons.push(`${product.rating.count} opiniones`);
    }

    const priceDiff = Math.abs(product.price - currentProduct.price);
    const pricePercent = ((priceDiff / currentProduct.price) * 100).toFixed(0);

    if (priceDiff <= currentProduct.price * 0.2) {
      reasons.push('Precio similar');
    } else if (priceDiff <= currentProduct.price * 0.3) {
      reasons.push(`${pricePercent}% de diferencia`);
    }

    return reasons.join(' • ') || 'Producto destacado';
  },
};
