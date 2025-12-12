import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#0066CC',
          'blue-light': '#3399FF',
          yellow: '#FFD700',
          'yellow-light': '#FFEB3B',
        },
      },
    },
  },
  plugins: [],
}
export default config
