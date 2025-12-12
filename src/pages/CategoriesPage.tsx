import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import { ProductCard, Button } from '../components/UIComponents';
import { Product } from '../types/catalog';

const CategoriesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category');
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name');
  const [filterStock, setFilterStock] = useState<'all' | 'in-stock'>('all');

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by stock
    if (filterStock === 'in-stock') {
      filtered = filtered.filter(product => product.inStock);
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'name':
        default:
          return a.name.localeCompare(b.name, 'he');
      }
    });

    return filtered;
  }, [selectedCategory, sortBy, filterStock]);

  const selectedCategoryData = categories.find(cat => cat.id === selectedCategory);

  const handleAddToCart = (productId: string) => {
    console.log('Added product to cart:', productId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {selectedCategoryData ? selectedCategoryData.name : 'כל הקטגוריות'}
        </h1>
        {selectedCategoryData && (
          <p className="text-gray-600 mb-4">
            {selectedCategoryData.description}
          </p>
        )}
        <p className="text-sm text-gray-500">
          נמצאו {filteredProducts.length} מוצרים
        </p>
      </div>

      {/* Filters and Sort */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4 space-x-reverse">
            <label className="text-sm font-medium text-gray-700">סינון:</label>
            <select
              value={filterStock}
              onChange={(e) => setFilterStock(e.target.value as 'all' | 'in-stock')}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
            >
              <option value="all">כל המוצרים</option>
              <option value="in-stock">זמינים במלאי</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-4 space-x-reverse">
            <label className="text-sm font-medium text-gray-700">מיון לפי:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'price' | 'rating')}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
            >
              <option value="name">שם</option>
              <option value="price">מחיר</option>
              <option value="rating">דירוג</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            לא נמצאו מוצרים
          </h3>
          <p className="text-gray-600 mb-6">
            נסה לשנות את הסינון או לבחור קטגוריה אחרת
          </p>
          <Button 
            onClick={() => window.location.href = '/categories'}
            variant="outline"
          >
            איפוס סינונים
          </Button>
        </div>
      )}
    </div>
  );
};

export default CategoriesPage;
