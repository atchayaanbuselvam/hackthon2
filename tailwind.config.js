/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#effdf4',
          100: '#d9fbe7',
          200: '#b5f5d1',
          300: '#7feab4',
          400: '#43d88f',
          500: '#17bf72',
          600: '#0c9b5c',
          700: '#0a7c4c',
          800: '#0b623e',
          900: '#0a5134',
          950: '#042e1e',
        },
        accent: {
          50: '#fff8ed',
          100: '#ffefd4',
          200: '#ffdba8',
          300: '#ffc070',
          400: '#ff9437',
          500: '#fe7111',
          600: '#ef550b',
          700: '#c63c09',
          800: '#9d300d',
          900: '#7e2a0e',
          950: '#441205',
        },
        neutral: {
          50: '#f6f7f6',
          100: '#e8eae8',
          200: '#d2d6d2',
          300: '#b0b8b1',
          400: '#879289',
          500: '#68756c',
          600: '#525d56',
          700: '#434b46',
          800: '#393f3b',
          900: '#2c312e',
          950: '#141715',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
