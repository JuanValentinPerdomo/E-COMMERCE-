'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { apiService, ApiServiceError } from '@/services/apiService';
import { useCartStore } from '@/store/cartStore';
import { Header } from '@/components/Header/Header';
import { ProductRecommendations } from '@/components/Product/ProductRecommendations';
import { useErrorHandler } from '@/components/Error/ErrorBoundary';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { error, handleError, clearError } = useErrorHandler();
  const addItem = useCartStore((state) => state.addItem);

  const productId = parseInt(params.id, 10);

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
        <main className="min-h-screen bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <p className="text-slate-600">Loading product...</p>
          </div>
        </main>
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800 font-semibold">
                ❌ {error || 'Product not found'}
              </p>
            </div>
            <Link
              href="/"
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-2 rounded transition"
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
      <main className="min-h-screen bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Link
            href="/"
            className="text-cyan-600 hover:text-cyan-700 transition mb-6 inline-block"
          >
            ← Back to Products
          </Link>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="flex items-center justify-center bg-gray-100 rounded-lg p-8">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-w-full max-h-96 object-contain"
                />
              </div>

              {/* Product Details */}
              <div>
                <h1 className="text-3xl font-bold mb-2 text-slate-900">
                  {product.title}
                </h1>
                <p className="text-gray-600 mb-4">{product.category}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-2xl font-bold text-yellow-500">
                    ⭐ {product.rating.rate}
                  </span>
                  <span className="text-gray-500">
                    ({product.rating.count} reviews)
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                  {product.description}
                </p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-5xl font-bold text-cyan-600">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                {/* Add to Cart */}
                <div className="flex gap-4 mb-6">
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-20 border rounded px-3 py-2 text-center"
                  />
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg font-semibold transition"
                  >
                    Add to Cart
                  </button>
                </div>

                <Link
                  href="/cart"
                  className="block text-center text-cyan-600 hover:text-cyan-700 transition"
                >
                  View Cart
                </Link>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <ProductRecommendations
            currentProductId={product.id}
            products={allProducts}
          />
        </div>
      </main>
    </>
  );
}
