import React from 'react'

export interface Category {
  id: string
  name: string
  description: string
  productCount: number
  icon: string
  color: 'blue' | 'yellow'
  badge?: string
}

interface CategoryCardProps {
  category: Category
  onClick?: () => void
}

export default function CategoryCard({ category, onClick }: CategoryCardProps) {
  const bgColor =
    category.color === 'blue'
      ? 'from-blue-500 to-primary-blue'
      : 'from-yellow-400 to-primary-yellow'

  const textColor = category.color === 'blue' ? 'text-white' : 'text-gray-900'

  return (
    <div
      onClick={onClick}
      className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer group transform hover:-translate-y-1"
    >
      <div className={`h-32 bg-gradient-to-br ${bgColor} relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full transform translate-x-8 -translate-y-8"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full transform -translate-x-6 translate-y-6"></div>
        </div>
        {category.badge && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10">
            {category.badge}
          </div>
        )}
        <div className={`absolute bottom-4 right-4 text-5xl ${textColor} opacity-80`}>
          {category.icon}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2 min-h-[2.5rem]">
          {category.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">
            {category.productCount} מוצרים
          </span>
          <button
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
              category.color === 'blue'
                ? 'bg-primary-blue text-white hover:bg-primary-blue-light'
                : 'bg-primary-yellow text-gray-900 hover:bg-primary-yellow-light'
            }`}
          >
            צפה בקטגוריה
          </button>
        </div>
      </div>
    </div>
  )
}
