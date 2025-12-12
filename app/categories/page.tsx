'use client'

import { useState, useMemo } from 'react'
import CategoriesHero from '@/components/CategoriesHero'
import CategoryCard from '@/components/CategoryCard'
import FilterChips from '@/components/FilterChips'
import ProductCard from '@/components/ProductCard'
import CuratedDealsSection from '@/components/CuratedDealsSection'
import { categories, filterOptions, products, curatedDeals } from '@/data/mockData'

export default function CategoriesPage() {
  const [selectedFilter, setSelectedFilter] = useState('all')

  const filteredProducts = useMemo(() => {
    if (selectedFilter === 'all') {
      return products
    }
    return products.filter((product) => product.category === selectedFilter)
  }, [selectedFilter])

  const handleCategoryClick = (categoryId: string) => {
    setSelectedFilter(categoryId)
    const productsSection = document.getElementById('products-section')
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <CategoriesHero />

      <main className="container mx-auto px-4 py-12">
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              הקטגוריות המובילות שלנו
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              בחרו קטגוריה וצפו במגוון המוצרים שלנו
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onClick={() => handleCategoryClick(category.id)}
              />
            ))}
          </div>
        </section>

        <section id="products-section" className="mb-16">
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              כל המוצרים
            </h2>
            <p className="text-lg text-gray-600">
              סנן לפי קטגוריה כדי למצוא בדיוק מה שאתה מחפש
            </p>
          </div>
          <FilterChips
            options={filterOptions}
            selectedOption={selectedFilter}
            onSelect={setSelectedFilter}
          />
          <div className="mb-6 text-sm text-gray-600">
            מציג {filteredProducts.length} מוצרים
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <CuratedDealsSection deals={curatedDeals} title="מבחר העורכים - מבצעים שווים במיוחד" />

        <section className="bg-gradient-to-r from-primary-blue to-primary-blue-light text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            לא מצאתם מה שחיפשתם?
          </h2>
          <p className="text-lg md:text-xl mb-6 text-blue-100">
            צרו איתנו קשר ונעזור לכם למצוא את המוצר המושלם
          </p>
          <button className="bg-white text-primary-blue px-8 py-3 rounded-full font-bold text-lg hover:bg-primary-yellow hover:text-gray-900 transition-colors">
            צור קשר
          </button>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 קטלוג קטגוריות. כל הזכויות שמורות.
          </p>
        </div>
      </footer>
    </div>
  )
}
