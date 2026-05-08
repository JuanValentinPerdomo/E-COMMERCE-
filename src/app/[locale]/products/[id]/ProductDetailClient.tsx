'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { apiService } from '@/services/apiService';
import { useCartStore } from '@/store/cartStore';
import { Header } from '@/components/Header/Header';
import { ProductRecommendationsAI } from '@/components/Product/ProductRecommendationsAI';
import { ProductDetailSkeleton } from '@/components/Product/ProductDetailSkeleton';
import { ErrorState } from '@/components/ErrorState';

interface ProductDetailClientProps {
  productId: number;
}

export function ProductDetailClient({ productId }: ProductDetailClientProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const addItem = useCartStore((state) => state.addItem);

  const clearError = useCallback(() => setError(null), []);
  const handleError = useCallback((err: unknown) => {
    if (err instanceof Error) {
      setError(err.message);
    } else {
      setError(String(err));
    }
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        clearError();
        const [productData, productsData] = await Promise.all([
          apiService.getProductById(productId),
          apiService.getProducts(),
        ]);
        setProduct(productData);
        setAllProducts(productsData);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [productId, clearError, handleError]);

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
      setQuantity(1);
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <ProductDetailSkeleton />
          </div>
        </main>
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-xl p-4 mb-6">
              <p className="text-red-800 dark:text-red-300 font-semibold">
                ❌ {error || 'Product not found'}
              </p>
            </div>
            <Link
              href="/"
              className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-2 rounded-lg transition"
            >
              Back to Products
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Link
            href="/"
            className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition mb-8 inline-block font-medium"
          >
            ← Back to Products
          </Link>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl dark:shadow-slate-900/50 p-8 md:p-12 mb-12 border border-gray-200 dark:border-slate-700">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Product Image */}
              <div className="flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-700 dark:to-slate-800 rounded-xl p-8">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-w-full max-h-96 object-contain"
                />
              </div>

              {/* Product Details */}
              <div className="space-y-6">
                <div>
                  <p className="text-cyan-600 dark:text-cyan-400 font-semibold uppercase text-sm mb-2 capitalize">
                    {product.category}
                  </p>
                  <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">
                    {product.title}
                  </h1>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-slate-700">
                  <span className="text-3xl font-bold text-yellow-500">
                    ⭐ {product.rating.rate}
                  </span>
                  <span className="text-gray-600 dark:text-slate-400">
                    ({product.rating.count} reviews)
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-700 dark:text-slate-300 text-lg leading-relaxed">
                  {product.description}
                </p>

                {/* Price */}
                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 rounded-xl p-6">
                  <p className="text-gray-600 dark:text-slate-400 text-sm mb-2">Price</p>
                  <span className="text-5xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                {/* Add to Cart */}
                <div className="flex gap-4">
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-20 border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 rounded-lg px-3 py-3 text-center font-semibold focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 active:scale-95"
                  >
                    Add to Cart
                  </button>
                </div>

                <Link
                  href="/cart"
                  className="block text-center text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition font-medium py-2"
                >
                  View Cart
                </Link>
              </div>
            </div>
          </div>

          {/* Recommendations (AI-powered) */}
          <ProductRecommendationsAI
            currentProductId={product.id}
            products={allProducts}
          />
        </div>
      </main>
    </>
  );
}
