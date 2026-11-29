/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kh: {
          black: '#050505',
          white: '#ffffff',
          gray: '#888888',
          lightgray: '#1a1a1a',
          border: '#333333',
          space: '#060a14',
          accent: '#F59E0B', // Warm gold/amber for cosmic theme
          blue: '#1a365d',
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        serif: ['"Playfair Display"', 'serif'], // Added tasteful serif
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        launch: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-100vh)' }
        },
        exhaust: {
          '0%': { opacity: 0, transform: 'scale(1)' },
          '50%': { opacity: 1, transform: 'scale(1.5)' },
          '100%': { opacity: 0, transform: 'scale(2)' }
        }
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'launch': 'launch 1s ease-in forwards',
        'exhaust': 'exhaust 0.5s ease-out infinite'
      },
    },
  },
  plugins: [],
}
