import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import StickySearchBar from './StickySearchBar';

const SiteHeader: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount] = useState(0);

  const navigationItems = [
    { label: 'קטגוריות', path: '/categories', icon: '🏷️' },
    { label: 'חיפוש', path: '#', icon: '🔍' },
    { label: 'מבצעים', path: '/categories', icon: '🎉' },
    { label: 'התחבר', path: '/login', icon: '👤' },
  ];

  return (
    <div className="w-full">
      {/* Main header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center flex-shrink-0">
              <div className="bg-brand-blue text-white px-4 py-2 rounded-lg font-bold text-xl">
                חנות
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8 space-x-reverse flex-grow justify-center">
              {navigationItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className="flex items-center gap-2 text-gray-700 hover:text-brand-blue transition-colors duration-200 font-medium text-sm"
                  title={item.label}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* Cart Icon (Desktop) */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/cart"
                className="relative flex items-center gap-2 text-gray-700 hover:text-brand-blue transition-colors duration-200 font-medium"
              >
                <span className="text-2xl">🛒</span>
                <span>עגלת קניות</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-brand-yellow text-brand-blue text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 text-gray-700 hover:text-brand-blue transition-colors"
              aria-label="Toggle menu"
            >
              <span className="text-2xl">☰</span>
            </button>
          </div>
        </div>
      </header>

      {/* Sticky Search Bar */}
      <StickySearchBar />

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-sm animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col gap-4 space-y-reverse">
              {navigationItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-brand-blue transition-colors duration-200 font-medium rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
              <Link
                to="/cart"
                className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-brand-blue transition-colors duration-200 font-medium rounded-lg relative"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="text-lg">🛒</span>
                <span>עגלת קניות</span>
                {cartCount > 0 && (
                  <span className="absolute top-3 right-2 bg-brand-yellow text-brand-blue text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};

export default SiteHeader;
