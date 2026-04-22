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
      // fontFamily: {
      //   // sans: ['var(--font-inter)', 'Arial', 'sans-serif'],
      // },
      colors: {
        ignite: {
          primary: '#FF6B00',     // Action & Logo
          secondary: '#FF9900',   // Status & Live
          accent: '#F5E600',      // Highlight & Text
          900: '#0A0A0A',         // Primary Background
          800: '#1C1C1C',         // Secondary Base
          700: '#2A2A2A',         // Border
          600: '#3A3A3A',         // Muted
        },
        'ignite-gray': {
          950: '#222222',
          900: '#333333',
          800: '#444444',
          700: '#555555',
          600: '#666666',
          400: '#888888',
          300: '#999999',
          200: '#aaaaaa',
          100: '#cccccc',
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
