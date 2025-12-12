import React from 'react'
import ProductCard, { Product } from './ProductCard'

interface CuratedDealsSectionProps {
  deals: Product[]
  title?: string
}

export default function CuratedDealsSection({
  deals,
  title = 'המבצעים שלנו',
}: CuratedDealsSectionProps) {
  return (
    <section className="bg-gradient-to-br from-primary-yellow-light/20 via-white to-primary-blue/5 py-12 rounded-2xl mb-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {title}
            </h2>
            <p className="text-gray-600">מוצרים נבחרים במחירים מיוחדים במخירה</p>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-full font-bold shadow-lg">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>מבצע מוגבל בזמן</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {deals.map((deal) => (
            <ProductCard key={deal.id} product={deal} />
          ))}
        </div>
      </div>
    </section>
  )
}
