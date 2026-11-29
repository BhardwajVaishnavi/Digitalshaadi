import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#7a1f2b', dark: '#5a1620', light: '#f8ece6' },
        gold: { DEFAULT: '#b8893a', light: '#e7cf9a' },
        ink: '#2a2024',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
