/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',

    // Or if using `src` directory:
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'Arial', 'sans-serif'],
      },
      colors: {
        slate: {
          950: '#0A0A0A',
          900: '#1C1C1C',
          800: '#2A2A2A',
          700: '#3A3A3A',
        },
        cyan: {
          400: '#F5E600',
          500: '#FF6B00',
          600: '#E05500',
        },
        purple: {
          400: '#FF9900',
          500: '#FF9900',
          600: '#FF6B00',
        },
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
