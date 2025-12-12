import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#007BFF',
        'brand-yellow': '#FFD700',
      },
      fontFamily: {
        'hebrew': ['Heebo', 'Alef', 'system-ui', 'sans-serif'],
      },
      animation: {
        'hover-scale': 'hover-scale 0.2s ease-in-out',
      },
      keyframes: {
        'hover-scale': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
} satisfies Config
