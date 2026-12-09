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
          white: '#FFFFFF',
          surface: '#F6F4F0',
          'surface-alt': '#F5F5F5',
          ivory: '#FAF8F5',
          'ivory-dark': '#F3ECE4',
          'ivory-soft': '#FDFCFA',
          blush: '#F7EFE9',
          'blush-soft': '#FAF4F0',
          nude: '#EADBD1',
          'nude-deep': '#D6C0B2',
          beige: '#EFE6DC',
          sand: '#E5DACF',
          gold: '#B8966C',
          'gold-dark': '#9A7950',
          'gold-deep': '#7C5E3B',
          'gold-light': '#D6BA92',
          dark: '#161413',
          charcoal: '#23201E',
          'charcoal-light': '#36322F',
          muted: '#6E6761',
          'muted-light': '#9A928B',
          border: '#EBEBEB',
          'border-warm': '#E6DFD5',
          'border-light': '#F2F0EC',
          'border-dark': '#D1C6B8',
          sale: '#961B00',
          success: '#428445',
          'success-bg': '#E8F0E9',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        editorial: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        'luxury': '0.14em',
        'luxury-wide': '0.2em',
        'heading': '0.06em',
        'subtle': '0.04em',
      },
      borderRadius: {
        'btn': '3px',
        'input': '3px',
        'media': '10px',
        'card': '10px',
        'box': '6px',
      },
      maxWidth: {
        'site': '1600px',
      },
      boxShadow: {
        'luxury-sm': '0 2px 8px -1px rgba(22, 20, 19, 0.04)',
        'soft': '0 4px 20px -2px rgba(22, 20, 19, 0.06)',
        'elevated': '0 12px 36px -4px rgba(22, 20, 19, 0.1)',
        'dropdown': '0 10px 28px -4px rgba(0, 0, 0, 0.09)',
        'drawer': '0 0 40px rgba(0, 0, 0, 0.18)',
      },
      screens: {
        'xs': '420px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      }
    },
  },
  plugins: [],
}
