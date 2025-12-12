export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  imageSrc: string;
  imageAlt: string;
};

export type Product = {
  id: string;
  name: string;
  imageSrc: string;
  imageAlt: string;
  price: number;
  originalPrice: number;
  rating: number; // 0..5
  reviewsCount: number;
  badge?: string;
};

export type Collection = {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: 'hero-1',
    eyebrow: 'מבצע פתיחה',
    title: 'כחול-צהוב, חזק יותר מהמחיר',
    description: 'הנחות בולטות, משלוח מהיר וכפתור אחד לקנייה. בדיוק כמו שמגיע לך.',
    primaryCta: 'לקנייה מהירה',
    secondaryCta: 'לכל המבצעים',
    imageSrc: '/images/hero-1.svg',
    imageAlt: 'מבצע פתיחה - רקע כחול וצהוב'
  },
  {
    id: 'hero-2',
    eyebrow: 'שופינג חכם',
    title: 'קונים יותר, משלמים פחות',
    description: 'דילים מתחלפים כל כמה שניות — תמיד יש משהו חדש בעמוד הבית.',
    primaryCta: 'גלה דילים',
    secondaryCta: 'המלצות היום',
    imageSrc: '/images/hero-2.svg',
    imageAlt: 'שופינג חכם - כרטיס מבצע'
  },
  {
    id: 'hero-3',
    eyebrow: 'חזרה לשגרה',
    title: 'הכל לבית, למשרד ולגיימינג',
    description: 'מוצרים נבחרים עם דירוגים, תגי הנחה ואנימציות הובר חלקות.',
    primaryCta: 'צפה במוצרים',
    secondaryCta: 'מותגים מומלצים',
    imageSrc: '/images/hero-3.svg',
    imageAlt: 'מוצרים לבית ולגיימינג'
  }
];

export const featuredProducts: Product[] = [
  {
    id: 'p-1',
    name: 'אוזניות בלוטות׳ אלחוטיות Pro',
    imageSrc: '/images/product-1.svg',
    imageAlt: 'אוזניות אלחוטיות',
    price: 199,
    originalPrice: 299,
    rating: 4.6,
    reviewsCount: 1832,
    badge: 'משלוח חינם'
  },
  {
    id: 'p-2',
    name: 'מקלדת מכנית RGB בעברית',
    imageSrc: '/images/product-2.svg',
    imageAlt: 'מקלדת מכנית',
    price: 249,
    originalPrice: 349,
    rating: 4.3,
    reviewsCount: 624
  },
  {
    id: 'p-3',
    name: 'שואב אבק רובוטי עם ניווט חכם',
    imageSrc: '/images/product-3.svg',
    imageAlt: 'שואב אבק רובוטי',
    price: 899,
    originalPrice: 1199,
    rating: 4.1,
    reviewsCount: 412,
    badge: 'רב מכר'
  },
  {
    id: 'p-4',
    name: 'מסך 27" 2K 165Hz לגיימינג',
    imageSrc: '/images/product-4.svg',
    imageAlt: 'מסך מחשב',
    price: 1099,
    originalPrice: 1399,
    rating: 4.7,
    reviewsCount: 295
  },
  {
    id: 'p-5',
    name: 'מצלמת אבטחה Wi‑Fi עם ראיית לילה',
    imageSrc: '/images/product-5.svg',
    imageAlt: 'מצלמת אבטחה',
    price: 149,
    originalPrice: 219,
    rating: 4.2,
    reviewsCount: 987
  },
  {
    id: 'p-6',
    name: 'בלנדר חזק 1200W עם 3 מהירויות',
    imageSrc: '/images/product-6.svg',
    imageAlt: 'בלנדר',
    price: 179,
    originalPrice: 249,
    rating: 4.0,
    reviewsCount: 211
  },
  {
    id: 'p-7',
    name: 'מטען מהיר GaN 65W כולל USB‑C',
    imageSrc: '/images/product-7.svg',
    imageAlt: 'מטען מהיר',
    price: 129,
    originalPrice: 179,
    rating: 4.8,
    reviewsCount: 503
  },
  {
    id: 'p-8',
    name: 'סט מחבתות פרימיום 3 חלקים',
    imageSrc: '/images/product-8.svg',
    imageAlt: 'מחבתות',
    price: 259,
    originalPrice: 349,
    rating: 4.4,
    reviewsCount: 148
  }
];

export const curatedCollections: Collection[] = [
  {
    id: 'c-1',
    title: 'Apple',
    subtitle: 'אביזרים והנחות',
    imageSrc: '/images/collection-1.svg',
    imageAlt: 'מותג Apple'
  },
  {
    id: 'c-2',
    title: 'גיימינג',
    subtitle: 'מסכים • עכברים • מקלדות',
    imageSrc: '/images/collection-2.svg',
    imageAlt: 'קטגוריית גיימינג'
  },
  {
    id: 'c-3',
    title: 'מטבח חכם',
    subtitle: 'קטנים שעושים גדול',
    imageSrc: '/images/collection-3.svg',
    imageAlt: 'קטגוריית מטבח חכם'
  },
  {
    id: 'c-4',
    title: 'Xiaomi',
    subtitle: 'מכשירים לבית ולדרך',
    imageSrc: '/images/collection-4.svg',
    imageAlt: 'מותג Xiaomi'
  },
  {
    id: 'c-5',
    title: 'טיפוח',
    subtitle: 'מכשירים ואביזרים',
    imageSrc: '/images/collection-5.svg',
    imageAlt: 'קטגוריית טיפוח'
  },
  {
    id: 'c-6',
    title: 'Lenovo',
    subtitle: 'לפטופים וציוד היקפי',
    imageSrc: '/images/collection-6.svg',
    imageAlt: 'מותג Lenovo'
  }
];
