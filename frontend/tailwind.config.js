/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef4ff',
          100: '#dce7ff',
          200: '#b8d0ff',
          300: '#8bb0ff',
          400: '#5c88ff',
          500: '#3660ff',
          600: '#2140f0',
          700: '#1c33c4',
          800: '#1c2d9c',
          900: '#1c2b7a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
