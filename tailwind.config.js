/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif']
      },
      colors: {
        dragon: {
          red: '#B71C1C',
          black: '#111111',
          gold: '#D4AF37',
          ivory: '#FFF8EF',
          ink: '#201719'
        }
      },
      boxShadow: {
        premium: '0 18px 55px rgba(17, 17, 17, 0.16)',
        card: '0 14px 34px rgba(32, 23, 25, 0.12)'
      },
      keyframes: {
        steam: {
          '0%': { transform: 'translateY(14px) scaleX(1)', opacity: '0' },
          '30%': { opacity: '0.42' },
          '100%': { transform: 'translateY(-34px) scaleX(1.7)', opacity: '0' }
        },
        lantern: {
          '0%, 100%': { transform: 'rotate(-3deg) translateY(0)' },
          '50%': { transform: 'rotate(3deg) translateY(4px)' }
        }
      },
      animation: {
        steam: 'steam 3.8s ease-in-out infinite',
        lantern: 'lantern 5s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
