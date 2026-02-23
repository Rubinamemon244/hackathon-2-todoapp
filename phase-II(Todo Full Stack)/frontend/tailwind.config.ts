import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Purple-Blue-Violet gradient palette
        violet: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        },
        indigo: {
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          950: '#1e1b4b',
        },
        blue: {
          400: '#60a5fa',
          600: '#2563eb',
          800: '#1e40af',
        },
        gray: {
          950: '#030712',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, #7c3aed, #6366f1, #2563eb)',
        'gradient-dark': 'linear-gradient(to bottom right, #030712, #1e1b4b, #312e81)',
      },
      animation: {
        'gradient-flow': 'gradient-flow 3s ease infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 3s linear infinite',
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
      },
      keyframes: {
        'gradient-flow': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      backgroundSize: {
        '200%': '200%',
      },
      backdropBlur: {
        xl: '24px',
      },
      scale: {
        105: '1.05',
      },
    },
  },
  plugins: [],
};

export default config;
