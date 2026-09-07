/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dw: {
          ivory: '#FCFAF7',
          'ivory-dark': '#F5F0E8',
          blush: '#F7EFE9',
          'blush-soft': '#FAF2ED',
          nude: '#EEDFD7',
          'nude-deep': '#DFC9BD',
          beige: '#F1E9DF',
          gold: '#C5A880',
          'gold-dark': '#A8895E',
          'gold-light': '#DFCCA9',
          dark: '#161413',
          charcoal: '#262322',
          muted: '#857D76',
          border: '#E8E1D7',
          'border-light': '#F0EBE3',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      letterSpacing: {
        'luxury': '0.22em',
        'subtle': '0.08em',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(22, 20, 19, 0.05)',
        'elevated': '0 10px 30px -4px rgba(22, 20, 19, 0.08)',
        'drawer': '0 0 50px rgba(0, 0, 0, 0.15)',
      },
      screens: {
        'xs': '475px',
      }
    },
  },
  plugins: [],
}
