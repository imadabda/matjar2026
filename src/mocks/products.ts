import type { Product } from '../types';

const img = {
  headphones:
    'https://images.unsplash.com/photo-1518449077437-412c7b4d4c64?auto=format&fit=crop&w=1200&q=60',
  headphones2:
    'https://images.unsplash.com/photo-1519669556878-63bdad8a1a49?auto=format&fit=crop&w=1200&q=60',
  headphones3:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=60',
  watch:
    'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1200&q=60',
  watch2:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=60',
  camera:
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=60',
  camera2:
    'https://images.unsplash.com/photo-1519183071298-a2962be96f6c?auto=format&fit=crop&w=1200&q=60',
  speaker:
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=60',
  speaker2:
    'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=60',
  laptop:
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=60',
  laptop2:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=60'
};

export const products: Product[] = [
  {
    id: 'p1',
    title: 'אוזניות אלחוטיות Pro ANC',
    shortDescription: 'ביטול רעשים, סאונד עשיר וחיי סוללה ארוכים.',
    description:
      'אוזניות אלחוטיות עם ביטול רעשים אקטיבי (ANC), איכות שמע גבוהה ומצב שקיפות. מתאימות לעבודה, נסיעות וספורט עם התאמה נוחה לאורך זמן.',
    price: 349,
    originalPrice: 449,
    rating: 4.6,
    ratingCount: 1287,
    images: [img.headphones, img.headphones2, img.headphones3],
    specs: {
      'חיבור': 'Bluetooth 5.3',
      'זמן שימוש': 'עד 28 שעות עם מארז טעינה',
      'ביטול רעשים': 'ANC + מצב שקיפות',
      'טעינה': 'USB‑C / טעינה מהירה'
    },
    reviews: [
      {
        id: 'r1',
        author: 'נועה',
        rating: 5,
        date: '2025-10-03',
        title: 'שדרוג אמיתי',
        body: 'ה-ANC מעולה והבאסים מדויקים. נוחות גם אחרי שעתיים עבודה.'
      },
      {
        id: 'r2',
        author: 'דניאל',
        rating: 4,
        date: '2025-09-12',
        title: 'תמורה טובה למחיר',
        body: 'סוללה חזקה, מיקרופון סביר. הייתי שמח לעוד טיפונת ווליום.'
      }
    ],
    relatedIds: ['p2', 'p4', 'p5'],
    category: 'אודיו'
  },
  {
    id: 'p2',
    title: 'רמקול Bluetooth קומפקטי',
    shortDescription: 'עמיד למים, עוצמה מפתיעה, חיבור מהיר.',
    description:
      'רמקול קומפקטי עם צליל מאוזן ועוצמתי. אידיאלי לים, לפיקניק או לחדר עבודה. כולל עמידות IPX7 וחיי סוללה מרשימים.',
    price: 189,
    originalPrice: 229,
    rating: 4.4,
    ratingCount: 642,
    images: [img.speaker, img.speaker2],
    specs: {
      'עמידות': 'IPX7',
      'סוללה': 'עד 12 שעות',
      'משקל': '420 גרם',
      'חיבור': 'Bluetooth 5.0'
    },
    reviews: [
      {
        id: 'r3',
        author: 'עומר',
        rating: 4,
        date: '2025-08-22',
        title: 'קטן אבל חזק',
        body: 'הווליום חזק מאוד לגודל. בבס קצת פחות עמוק אבל מצוין למחיר.'
      }
    ],
    relatedIds: ['p1', 'p4', 'p6'],
    category: 'אודיו'
  },
  {
    id: 'p3',
    title: 'שעון חכם Fit 2',
    shortDescription: 'מדדים בריאותיים, התראות, ומעקב אימונים.',
    description:
      'שעון חכם עם מסך בהיר, ניטור דופק 24/7, מדידת שינה, ויותר מ-100 מצבי אימון. סנכרון מהיר עם iOS/Android.',
    price: 299,
    originalPrice: 369,
    rating: 4.3,
    ratingCount: 913,
    images: [img.watch, img.watch2],
    specs: {
      'מסך': '1.65" AMOLED',
      'חיי סוללה': 'עד 7 ימים',
      'עמידות': '5ATM',
      'חיישנים': 'דופק, SpO2, שינה'
    },
    reviews: [
      {
        id: 'r4',
        author: 'שרון',
        rating: 5,
        date: '2025-07-07',
        title: 'נוח ויפה',
        body: 'מסך חד, מדדים מדויקים, ורצועה נוחה. עובד נהדר עם אנדרואיד.'
      }
    ],
    relatedIds: ['p6', 'p5', 'p1'],
    category: 'לבישים'
  },
  {
    id: 'p4',
    title: 'מצלמה קומפקטית 4K',
    shortDescription: 'וידאו 4K, ייצוב תמונה, חיבור Wi‑Fi.',
    description:
      'מצלמה קומפקטית המיועדת ליוצרי תוכן. כוללת צילום 4K, מיקרופון מובנה איכותי וייצוב תמונה לעבודה ידנית. מתאימה לבלוגים, טיולים ומשפחה.',
    price: 899,
    originalPrice: 999,
    rating: 4.5,
    ratingCount: 321,
    images: [img.camera, img.camera2],
    specs: {
      'רזולוציית וידאו': '4K 30fps',
      'חיישן': '20MP',
      'חיבור': 'Wi‑Fi / USB‑C',
      'משקל': '310 גרם'
    },
    reviews: [
      {
        id: 'r5',
        author: 'מאיה',
        rating: 4,
        date: '2025-06-19',
        title: 'תמונה נהדרת',
        body: 'איכות מצוינת, קצת מתחממת בצילום ארוך ב-4K אבל עדיין מעולה.'
      }
    ],
    relatedIds: ['p5', 'p2', 'p1'],
    category: 'צילום'
  },
  {
    id: 'p5',
    title: 'מחשב נייד Ultrabook 14"',
    shortDescription: 'קל, מהיר, מסך חד — לעבודה וללימודים.',
    description:
      'Ultrabook קל במיוחד עם ביצועים מצוינים לעבודה יומיומית, ריבוי משימות ושיחות וידאו. כולל מקלדת מוארת וסוללה לעבודה לאורך יום.',
    price: 3299,
    originalPrice: 3599,
    rating: 4.2,
    ratingCount: 208,
    images: [img.laptop, img.laptop2],
    specs: {
      'מעבד': '8‑Core',
      'זיכרון': '16GB',
      'אחסון': '512GB SSD',
      'משקל': '1.25 ק"ג'
    },
    reviews: [
      {
        id: 'r6',
        author: 'יובל',
        rating: 4,
        date: '2025-05-01',
        title: 'מעולה לעבודה',
        body: 'שקט, מסך מעולה. הייתי רוצה עוד חיבורים אבל הדונגלים פותרים.'
      }
    ],
    relatedIds: ['p6', 'p3', 'p4'],
    category: 'מחשבים'
  },
  {
    id: 'p6',
    title: 'מטען מהיר 65W USB‑C',
    shortDescription: 'מטען קומפקטי למחשב/טלפון עם טעינה מהירה.',
    description:
      'מטען GaN קומפקטי עם הספק 65W, מתאים למחשבים ניידים, טאבלטים וטלפונים. כולל הגנות חום ומתח ומאפשר טעינה מהירה ובטוחה.',
    price: 129,
    rating: 4.7,
    ratingCount: 1544,
    images: [
      'https://images.unsplash.com/photo-1583863788434-e58a36330b85?auto=format&fit=crop&w=1200&q=60',
      'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=1200&q=60'
    ],
    specs: {
      'הספק': '65W',
      'טכנולוגיה': 'GaN',
      'יציאות': 'USB‑C',
      'תאימות': 'PD 3.0'
    },
    reviews: [
      {
        id: 'r7',
        author: 'אלון',
        rating: 5,
        date: '2025-11-20',
        title: 'חובה בכל תיק',
        body: 'קטן, חזק, ולא מתחמם. טוען גם את הלפטופ וגם את הנייד.'
      }
    ],
    relatedIds: ['p5', 'p3', 'p1'],
    category: 'אביזרים'
  }
];

export function getProductById(productId: string) {
  return products.find((p) => p.id === productId);
}

export function getRelatedProducts(productId: string) {
  const p = getProductById(productId);
  if (!p) return [];
  return p.relatedIds.map((id) => getProductById(id)).filter(Boolean) as Product[];
}
