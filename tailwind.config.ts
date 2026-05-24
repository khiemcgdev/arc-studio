import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void:  '#080808',
        bone:  '#F5F2EE',
        stone: '#9A9590',
        iron:  '#3A3835',
        gold:  '#B8A48E',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
      },
      letterSpacing: {
        luxury: '0.35em',
        widest: '0.45em',
      },
      transitionTimingFunction: {
        luxury:    'cubic-bezier(0.76, 0, 0.24, 1)',
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
      transitionDuration: {
        '1800': '1800ms',
        '2000': '2000ms',
        '2400': '2400ms',
      },
      borderColor: {
        DEFAULT: 'rgba(154,149,144,0.12)',
      },
      opacity: {
        '3':  '0.03',
        '8':  '0.08',
        '15': '0.15',
      },
      screens: {
        xs: '375px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '9998': '9998',
        '9999': '9999',
      },
    },
  },
  plugins: [],
}

export default config
