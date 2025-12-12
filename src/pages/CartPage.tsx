import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/UIComponents';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const CartPage: React.FC = () => {
  // This will be replaced with actual cart state management later
  const cartItems: CartItem[] = [];
  const total = 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">עגלת הקניות</h1>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            העגלה שלך ריקה
          </h2>
          <p className="text-gray-600 mb-8">
            התחל לקנות והוסף מוצרים לעגלה
          </p>
          <Link to="/categories">
            <Button size="lg">
              התחל לקנות
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Cart item placeholder - will be implemented in future tickets */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <p className="text-gray-500 text-center">
                פריטי עגלה יוצגו כאן (בפיתוח עתידי)
              </p>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-fit">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              סיכום הזמנה
            </h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">סכום ביניים:</span>
                <span className="font-medium">₪{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">משלוח:</span>
                <span className="font-medium">₪0.00</span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold">סה״כ:</span>
                  <span className="text-lg font-bold text-brand-blue">₪{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <Button 
              size="lg" 
              className="w-full"
              disabled={cartItems.length === 0}
            >
              לתשלום
            </Button>
            
            <Link to="/categories">
              <Button variant="outline" size="lg" className="w-full mt-3">
                המשך לקניות
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
