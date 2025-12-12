import React from 'react';
import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import { ProductCard, Button } from '../components/UIComponents';

const HomePage: React.FC = () => {
  const featuredProducts = products.slice(0, 4);

  const handleAddToCart = (productId: string) => {
    console.log('Added product to cart:', productId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-blue to-blue-600 text-white rounded-2xl p-8 mb-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            ברוכים הבאים לחנות שלנו
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            מגוון רחב של מוצרים איכותיים במחירים מעולים
          </p>
          <Link to="/categories">
            <Button variant="secondary" size="lg">
              צפו בקטגוריות
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          קטגוריות פופולריות
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link 
              key={category.id}
              to={`/categories?category=${category.id}`}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="h-48 bg-gradient-to-br from-brand-blue to-blue-400 flex items-center justify-center">
                  <span className="text-4xl text-white">📁</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">
                    {category.description}
                  </p>
                  <span className="text-brand-blue font-medium">
                    {category.productCount} מוצרים
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            מוצרים מובילים
          </h2>
          <Link to="/categories">
            <Button variant="outline">
              צפו בכל המוצרים
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div key={product.id}>
              <Link to={`/product/${product.id}`}>
                <ProductCard 
                  product={product} 
                  onAddToCart={handleAddToCart}
                />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
