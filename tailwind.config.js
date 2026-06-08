/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#0B0F19',
          900: '#111827',
          800: '#1F2937',
          700: '#374151',
        },
        emerald: {
          400: '#34D399',
          500: '#10B981',
        }
      }
    },
  },
  plugins: [],
}