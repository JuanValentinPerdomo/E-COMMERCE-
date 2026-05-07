'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/types';
import { ProductCard } from '@/components/Product/ProductCard';
import { Header } from '@/components/Header/Header';
import { apiService, ApiServiceError } from '@/services/apiService';
import { useErrorHandler } from '@/components/Error/ErrorBoundary';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const { error, handleError, clearError } = useErrorHandler();

  const loadData = async () => {
    try {
      setLoading(true);
      clearError();
      const [productsData, categoriesData] = await Promise.all([
        apiService.getProducts(),
        apiService.getCategories(),
      ]);
      setProducts(productsData);
      setFilteredProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      handleError(err);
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
      <main className="min-h-screen bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-8 text-slate-900">Products Catalog</h1>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800 font-semibold">❌ {error}</p>
              <button
                onClick={loadData}
                className="mt-3 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
              >
                Reintentar
              </button>
            </div>
          )}

          {!error && (
            <>
              {/* Search Bar */}
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 mb-6 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />

              {/* Category Filter */}
              <div className="mb-8">
                <h3 className="font-semibold mb-3 text-slate-900">Filter by Category:</h3>
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => handleCategoryChange('all')}
                    className={`px-4 py-2 rounded transition ${
                      selectedCategory === 'all'
                        ? 'bg-cyan-600 text-white'
                        : 'bg-white text-slate-900 hover:bg-gray-100 border'
                    }`}
                  >
                    All Products
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={`px-4 py-2 rounded transition capitalize ${
                        selectedCategory === cat
                          ? 'bg-cyan-600 text-white'
                          : 'bg-white text-slate-900 hover:bg-gray-100 border'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Products Grid */}
              {loading ? (
                <div className="text-center py-12">
                  <p className="text-slate-600">Loading products...</p>
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-slate-600">No products found</p>
                </div>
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
