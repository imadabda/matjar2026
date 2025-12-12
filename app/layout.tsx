import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'קטלוג קטגוריות - אתר מסחר',
  description: 'קטלוג מקיף של קטגוריות מוצרים',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
