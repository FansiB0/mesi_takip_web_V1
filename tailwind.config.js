/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
        navy: {
          50: '#f0f4f9',
          100: '#d9e1f2',
          200: '#b3c4e5',
          300: '#8da7d8',
          400: '#678acb',
          500: '#3d5a80',
          600: '#2c3e50',
          700: '#1a2332',
          800: '#0f1419',
          900: '#060809',
        },
        lacivert: '#1a2332',
        'koyu-mavi': '#2c3e50',
        'gradient-purple': '#6d3f91',
        'gradient-dark': '#0f1419',
      },
      backgroundImage: {
        'gradient-navy': 'linear-gradient(135deg, #1a2332 0%, #2c3e50 100%)',
        'gradient-purple-dark': 'linear-gradient(135deg, #0f1419 0%, #2c3e50 50%, #6d3f91 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(58, 90, 128, 0.1) 0%, rgba(109, 63, 145, 0.1) 100%)',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.15)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.2)',
        'dark': '0 4px 20px 0 rgba(0, 0, 0, 0.3)',
        'dark-lg': '0 10px 30px 0 rgba(0, 0, 0, 0.4)',
        'card': '0 4px 12px 0 rgba(0, 0, 0, 0.15)',
      },
      borderRadius: {
        'card': '12px',
        'xl': '16px',
        '2xl': '20px',
      },
    },
  },
  plugins: [],
};
