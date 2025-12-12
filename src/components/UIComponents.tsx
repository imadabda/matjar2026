import React from 'react';

// Elevated Card Component
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hoverable = true 
}) => {
  return (
    <div 
      className={`
        bg-white rounded-lg shadow-md border border-gray-200
        ${hoverable ? 'hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ease-in-out' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

// Product Card Component
interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    inStock: boolean;
    rating?: number;
  };
  onAddToCart?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-square bg-gray-100 relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold">אזל מהמלאי</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center mb-2">
          {product.rating && (
            <div className="flex items-center">
              <span className="text-yellow-400">★</span>
              <span className="text-sm text-gray-600 mr-1">{product.rating}</span>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <span className="text-brand-blue font-bold text-xl">₪{product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-500 line-through text-sm">₪{product.originalPrice}</span>
            )}
          </div>
          <button 
            onClick={() => onAddToCart?.(product.id)}
            disabled={!product.inStock}
            className={`
              px-4 py-2 rounded-lg font-medium transition-all duration-200
              ${product.inStock 
                ? 'bg-brand-blue text-white hover:bg-blue-600 hover:shadow-md transform hover:scale-105' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            הוסף לעגלה
          </button>
        </div>
      </div>
    </Card>
  );
};

// Button Component
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = ''
}) => {
  const baseClasses = 'font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-brand-blue text-white hover:bg-blue-600 focus:ring-brand-blue',
    secondary: 'bg-brand-yellow text-brand-blue hover:bg-yellow-400 focus:ring-brand-yellow',
    outline: 'border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white focus:ring-brand-blue'
  };
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  
  const disabledClasses = disabled 
    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
    : '';
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabledClasses}
        ${className}
      `}
    >
      {children}
    </button>
  );
};
