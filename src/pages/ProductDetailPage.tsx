import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { Button } from '../components/UIComponents';

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const [quantity, setQuantity] = useState(1);
  
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">מוצר לא נמצא</h1>
          <p className="text-gray-600 mb-6">המוצר שחיפשת אינו קיים במאגר שלנו</p>
          <Link to="/categories">
            <Button>חזרה לקטגוריות</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    console.log(`Added ${quantity} of product ${product.id} to cart`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 space-x-reverse text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-brand-blue">בית</Link>
        <span>/</span>
        <Link to="/categories" className="hover:text-brand-blue">קטגוריות</Link>
        <span>/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images && product.images.length > 0 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img 
                    src={image} 
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            {product.rating && (
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span 
                      key={i} 
                      className={`text-lg ${i < Math.floor(product.rating!) ? 'text-yellow-400' : 'text-gray-300'}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="mr-2 text-gray-600">({product.reviewCount} ביקורות)</span>
              </div>
            )}
            <div className="flex items-center space-x-4 space-x-reverse mb-6">
              <span className="text-4xl font-bold text-brand-blue">₪{product.price}</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-500 line-through">₪{product.originalPrice}</span>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">תיאור המוצר</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {product.brand && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">מותג</h3>
              <p className="text-gray-700">{product.brand}</p>
            </div>
          )}

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">זמינות</h3>
            <p className={product.inStock ? 'text-green-600' : 'text-red-600'}>
              {product.inStock ? 'זמין במלאי' : 'אזל מהמלאי'}
            </p>
          </div>

          {product.tags && product.tags.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">תגיות</h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart Section */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center space-x-4 space-x-reverse mb-6">
              <label className="text-lg font-semibold text-gray-900">כמות:</label>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  −
                </button>
                <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="flex space-x-4 space-x-reverse">
              <Button 
                onClick={handleAddToCart}
                disabled={!product.inStock}
                size="lg"
                className="flex-1"
              >
                הוסף לעגלה
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="flex-1"
              >
                קנה עכשיו
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
