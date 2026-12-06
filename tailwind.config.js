/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  // Tema escuro controlado pela classe "dark" no <html> (feito pelo ThemeContext).
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
}
