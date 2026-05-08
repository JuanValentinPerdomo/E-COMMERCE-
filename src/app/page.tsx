'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/types';
import { ProductCard } from '@/components/Product/ProductCard';
import { ProductCardSkeleton } from '@/components/Product/ProductCardSkeleton';
import { Header } from '@/components/Header/Header';
import { ErrorState } from '@/components/ErrorState';
import { EmptyState } from '@/components/EmptyState';
import { apiService } from '@/services/apiService';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [productsData, categoriesData] = await Promise.all([
        apiService.getProducts(),
        apiService.getCategories(),
      ]);
      setProducts(productsData);
      setFilteredProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to load products';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleFilter = (category: string, search: string) => {
    let filtered = products;

    if (category !== 'all') {
      filtered = filtered.filter((p) => p.category === category);
    }

    if (search) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    handleFilter(category, searchTerm);
  };

  const handleSearchChange = (search: string) => {
    setSearchTerm(search);
    handleFilter(selectedCategory, search);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="mb-12 text-center">
            <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Products Catalog
            </h1>
            <p className="text-gray-600 dark:text-slate-400">Discover our amazing collection</p>
          </div>

          {/* Error State */}
          {error && <ErrorState message={error} onRetry={loadData} />}

          {!error && (
            <>
              {/* Search Bar */}
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 mb-8 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-white transition-all"
                disabled={loading}
              />

              {/* Category Filter */}
              <div className="mb-10">
                <h3 className="font-semibold mb-4 text-slate-900 dark:text-slate-100 text-lg">
                  Filter by Category:
                </h3>
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => handleCategoryChange('all')}
                    disabled={loading}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 ${
                      selectedCategory === 'all'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                        : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:shadow-md border border-gray-200 dark:border-slate-700'
                    }`}
                  >
                    All Products
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      disabled={loading}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 capitalize disabled:opacity-50 ${
                        selectedCategory === cat
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                          : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:shadow-md border border-gray-200 dark:border-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Products Grid */}
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <ProductCardSkeleton key={i} />
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <EmptyState
                  icon="📦"
                  title="No products found"
                  description={
                    searchTerm || selectedCategory !== 'all'
                      ? 'Try adjusting your filters or search'
                      : 'No products available'
                  }
                  action={
                    searchTerm || selectedCategory !== 'all'
                      ? {
                          label: 'Clear Filters',
                          onClick: () => {
                            setSearchTerm('');
                            handleCategoryChange('all');
                          },
                        }
                      : undefined
                  }
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </>
  );
}
