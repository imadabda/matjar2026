import { Product, Category } from '../types/catalog';

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'אלקטרוניקה',
    nameEn: 'Electronics',
    description: 'מכשירים אלקטרוניים מתקדמים',
    image: '/images/categories/electronics.jpg',
    productCount: 45
  },
  {
    id: 'clothing',
    name: 'אופנה',
    nameEn: 'Clothing',
    description: 'ביגוד ואביזרי אופנה',
    image: '/images/categories/clothing.jpg',
    productCount: 32
  },
  {
    id: 'home',
    name: 'בית וגן',
    nameEn: 'Home & Garden',
    description: 'ריהוט ואביזרי בית',
    image: '/images/categories/home.jpg',
    productCount: 28
  },
  {
    id: 'sports',
    name: 'ספורט',
    nameEn: 'Sports',
    description: 'ציוד ספורט ופעילויות גופניות',
    image: '/images/categories/sports.jpg',
    productCount: 19
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'טלפון חכם מתקדם',
    nameEn: 'Advanced Smartphone',
    price: 2999,
    originalPrice: 3599,
    description: 'טלפון חכם עם מצלמה מתקדמת וביצועים גבוהים',
    category: 'electronics',
    image: '/images/products/smartphone.jpg',
    images: ['/images/products/smartphone-1.jpg', '/images/products/smartphone-2.jpg'],
    inStock: true,
    rating: 4.5,
    reviewCount: 127,
    brand: 'TechPro',
    tags: ['smartphone', 'android', 'camera']
  },
  {
    id: '2',
    name: 'חולצת כותנה איכותית',
    nameEn: 'Premium Cotton T-Shirt',
    price: 89,
    description: 'חולצת כותנה 100% באיכות פרימיום',
    category: 'clothing',
    image: '/images/products/tshirt.jpg',
    inStock: true,
    rating: 4.2,
    reviewCount: 89,
    brand: 'ComfortWear',
    tags: ['clothing', 'cotton', 'casual']
  },
  {
    id: '3',
    name: 'כורסא מעוצבת',
    nameEn: 'Designer Armchair',
    price: 1299,
    description: 'כורסא מעוצבת ונוחה לסלון',
    category: 'home',
    image: '/images/products/armchair.jpg',
    inStock: false,
    rating: 4.7,
    reviewCount: 34,
    brand: 'HomeStyle',
    tags: ['furniture', 'chair', 'living-room']
  },
  {
    id: '4',
    name: 'כדורגל מקצועי',
    nameEn: 'Professional Football',
    price: 159,
    description: 'כדורגל איכותי למשחק מקצועי',
    category: 'sports',
    image: '/images/products/football.jpg',
    inStock: true,
    rating: 4.3,
    reviewCount: 76,
    brand: 'SportMax',
    tags: ['sports', 'football', 'equipment']
  }
];
