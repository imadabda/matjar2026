import React, { useState } from 'react';

const StickySearchBar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      // TODO: Implement search functionality
    }
  };

  return (
    <div className="sticky top-16 z-30 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <form onSubmit={handleSearch} className="w-full">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="חפש מוצרים..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
              aria-label="Search products"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-brand-blue text-white rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200 flex items-center gap-2 whitespace-nowrap"
            >
              <span>🔍</span>
              <span>חפש</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StickySearchBar;
