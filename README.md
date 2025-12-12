# קטלוג קטגוריות - Categories Catalog

A full-featured categories catalog page with Hebrew RTL support, built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- 🌐 **Full RTL Support**: Complete Hebrew language support with right-to-left layout
- 🎨 **Modern Design**: Blue and yellow accent colors with responsive layouts
- 📱 **Responsive**: Works seamlessly on mobile (1 column), tablet (2 columns), and desktop (3 columns)
- 🔍 **Client-Side Filtering**: Filter products by category with smooth transitions
- 🏷️ **Category Cards**: Interactive category cards with promo badges and hover effects
- 🛍️ **Product Grid**: Reusable ProductCard component with pricing, ratings, and discounts
- ⭐ **Curated Deals Section**: Special section for editor picks and deals
- 🎯 **Hero Banner**: Eye-catching hero section highlighting main categories

## Project Structure

```
/home/engine/project/
├── app/
│   ├── categories/
│   │   └── page.tsx          # Main categories catalog page
│   ├── globals.css            # Global styles with RTL configuration
│   ├── layout.tsx             # Root layout with Hebrew RTL setup
│   └── page.tsx               # Home page (redirects to /categories)
├── components/
│   ├── CategoryCard.tsx       # Category card with blue/yellow accents
│   ├── CategoriesHero.tsx     # Hero/banner section
│   ├── CuratedDealsSection.tsx # Curated deals section
│   ├── FilterChips.tsx        # Filter chips/tabs for categories
│   └── ProductCard.tsx        # Reusable product card component
├── data/
│   └── mockData.ts            # Mock data for categories and products
└── [config files]
```

## Components

### CategoryCard
- Blue/yellow gradient backgrounds
- Promo badges
- Product count display
- Hover effects and animations
- Responsive design

### ProductCard
- Product image placeholder
- Price display with discounts
- Rating stars
- Badge support
- RTL-friendly layout

### FilterChips
- Interactive filter tabs
- Product count per category
- Active state styling
- Smooth transitions

### CategoriesHero
- Gradient background with patterns
- Statistics display
- Responsive typography
- Hebrew text

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000/categories](http://localhost:3000/categories) to view the categories catalog.

### Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS framework
- **RTL Support**: Complete Hebrew language support

## Features Implemented

✅ Full `/categories` route with catalog experience  
✅ Hero/banner with Hebrew titles and imagery  
✅ Filter chips/tabs for client-side filtering  
✅ Reusable ProductCard component  
✅ CategoryCard with blue/yellow accents and promo badges  
✅ Responsive layouts (2-3 columns desktop, 1 column mobile)  
✅ Curated deals/editor picks section  
✅ RTL-friendly design throughout  
✅ Smooth category switching with grid updates  
✅ Consistent spacing and shadows  
✅ Israeli retail portal aesthetic  

## Customization

### Colors

Edit `tailwind.config.ts` to customize the blue and yellow accent colors:

```typescript
colors: {
  primary: {
    blue: '#0066CC',
    'blue-light': '#3399FF',
    yellow: '#FFD700',
    'yellow-light': '#FFEB3B',
  },
}
```

### Mock Data

Edit `data/mockData.ts` to add or modify:
- Categories
- Products
- Filter options
- Curated deals

## License

Private project - All rights reserved.
