/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050816',
          900: '#0a0f24',
          800: '#111935',
          700: '#1b2447',
          600: '#2a3666',
        },
      },
    },
  },
  plugins: [],
};
