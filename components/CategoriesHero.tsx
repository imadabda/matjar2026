import React from 'react'

export default function CategoriesHero() {
  return (
    <div className="relative bg-gradient-to-r from-primary-blue via-blue-600 to-primary-blue-light text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-yellow rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-yellow-light rounded-full transform translate-x-1/2 translate-y-1/2"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white rounded-full"></div>
      </div>
      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            קטלוג הקטגוריות שלנו
          </h1>
          <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-2xl">
            גלו את המגוון הרחב של המוצרים שלנו - מאלקטרוניקה ויופי ועד לבית וגינה.
            כל מה שאתם צריכים במקום אחד, במחירים הטובים ביותר!
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
              <div className="text-3xl font-bold">1000+</div>
              <div className="text-sm text-blue-100">מוצרים</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
              <div className="text-3xl font-bold">12</div>
              <div className="text-sm text-blue-100">קטגוריות</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
              <div className="text-3xl font-bold">24/7</div>
              <div className="text-sm text-blue-100">שירות לקוחות</div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </div>
  )
}
