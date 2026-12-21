/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF8F4',
        cream: '#F3EBE1',
        sand: '#E7D9C9',
        ink: '#221E1B',
        charcoal: '#37312C',
        muted: '#7C7269',
        gold: {
          DEFAULT: '#B8965F',
          light: '#D9C3A0',
          dark: '#8F7040',
        },
        blush: '#C99B8B',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(34, 30, 27, 0.12)',
        card: '0 18px 50px -20px rgba(34, 30, 27, 0.22)',
        lux: '0 30px 80px -30px rgba(34, 30, 27, 0.35)',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(28px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.94)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        drawCheck: {
          from: { strokeDashoffset: '48' },
          to: { strokeDashoffset: '0' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-out both',
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        slideIn: 'slideIn 0.35s ease-out both',
        scaleIn: 'scaleIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        shimmer: 'shimmer 1.6s infinite',
        drawCheck: 'drawCheck 0.6s 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};
