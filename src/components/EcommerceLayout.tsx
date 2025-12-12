import React from 'react';
import { Outlet } from 'react-router-dom';
import SiteHeader from './site/SiteHeader';
import SiteFooter from './site/SiteFooter';

const EcommerceLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-hebrew flex flex-col">
      {/* Site Header with Navigation and Search Bar */}
      <SiteHeader />

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Site Footer */}
      <SiteFooter />
    </div>
  );
};

export default EcommerceLayout;
