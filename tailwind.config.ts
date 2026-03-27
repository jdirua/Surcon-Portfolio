
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#1e3a5f',
        'accent-red': '#e63946',
        'teal-glow': '#64ffda',
        'dark-navy': '#0a1f2f',
      },
    },
  },
  plugins: [],
}
export default config
