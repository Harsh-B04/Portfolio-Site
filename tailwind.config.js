/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        space: '#05070D', // page background
        fg: '#E8ECF3', // text
        lead: '#D5DBE6', // hero intro line
        muted: '#A3ACBC', // secondary text
        dim: '#828C9F', // labels
        accent: { DEFAULT: '#F5A524', hover: '#FFD27A', ink: '#140D00' }, // amber
        note: '#7DD3FC', // cyan annotations
        coral: { DEFAULT: '#FF8C78', soft: '#FFB4A8' }, // wrong answers, warnings
        line: { DEFAULT: 'rgba(150,172,214,.16)', strong: 'rgba(150,172,214,.34)' },
        panel: { DEFAULT: 'rgba(11,15,26,.82)', solid: '#0B0F1A' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        label: ['11px', { letterSpacing: '.14em', lineHeight: '1.4' }],
      },
      lineHeight: { body: '1.7' },
      minHeight: { btn: '46px', touch: '44px' },
      maxWidth: { page: '1240px' },
      keyframes: {
        orbit: { to: { transform: 'rotate(360deg)' } },
        blink: { '50%': { opacity: '.3' } },
        launch: { '0%': { transform: 'translateY(0)' }, '100%': { transform: 'translateY(-100vh)' } },
        exhaust: { '0%': { opacity: '0', transform: 'scale(1)' }, '50%': { opacity: '1', transform: 'scale(1.5)' }, '100%': { opacity: '0', transform: 'scale(2)' } },
      },
      animation: {
        orbit: 'orbit 60s linear infinite',
        blink: 'blink 2.2s ease-in-out infinite',
        launch: 'launch 1s ease-in forwards',
        exhaust: 'exhaust .5s ease-out infinite',
      },
    },
  },
  plugins: [],
};
