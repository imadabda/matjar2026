import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const EcommerceLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-hebrew">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <div className="bg-brand-blue text-white px-4 py-2 rounded-lg font-bold text-xl">
                חנות
              </div>
            </Link>

            {/* Navigation */}
            <nav className="flex space-x-8 space-x-reverse">
              <Link 
                to="/" 
                className="text-gray-700 hover:text-brand-blue transition-colors duration-200 font-medium"
              >
                בית
              </Link>
              <Link 
                to="/categories" 
                className="text-gray-700 hover:text-brand-blue transition-colors duration-200 font-medium"
              >
                קטגוריות
              </Link>
              <Link 
                to="/cart" 
                className="text-gray-700 hover:text-brand-blue transition-colors duration-200 font-medium relative"
              >
                עגלה
                {/* Cart item count badge */}
                <span className="absolute -top-2 -right-2 bg-brand-yellow text-brand-blue text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  0
                </span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">חנות מקוונת</h3>
              <p className="text-gray-300">
                החנות המקוונת המובילה בישראל עם מגוון רחב של מוצרים איכותיים
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">קישורים מהירים</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">בית</Link></li>
                <li><Link to="/categories" className="text-gray-300 hover:text-white transition-colors">קטגוריות</Link></li>
                <li><Link to="/cart" className="text-gray-300 hover:text-white transition-colors">עגלה</Link></li>
                <li><Link to="/checkout" className="text-gray-300 hover:text-white transition-colors">תשלום</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">צור קשר</h3>
              <p className="text-gray-300">
                אימייל: info@store.co.il<br/>
                טלפון: 03-1234567
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-300">
              © 2024 חנות מקוונת ישראלית. כל הזכויות שמורות.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EcommerceLayout;
