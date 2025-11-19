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
        'notion-bg': '#ffffff',
        'notion-sidebar': '#f7f6f3',
        'notion-text': '#37352f',
        'notion-text-light': '#9b9a97',
        'notion-hover': '#efefed',
      },
    },
  },
  plugins: [],
}
export default config
