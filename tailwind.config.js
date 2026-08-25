/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        myntra: {
          pink: '#FF3E6C',
          pinkHover: '#E7335D',
          pinkLight: '#FFF1F4',
          dark: '#282C3F',
          muted: '#535766',
          lightMuted: '#94969F',
          bg: '#F5F5F6',
          border: '#EAEAEC',
          green: '#03A685',
          greenLight: '#E8F8F5',
          amber: '#E67E22',
          amberLight: '#FEF5E7',
          blue: '#3470E4',
          blueLight: '#EEF4FF',
        },
      },
      fontFamily: {
        sans: ['Assistant', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'phone': '0 25px 60px -15px rgba(0, 0, 0, 0.25), 0 0 0 12px #1f2937, 0 0 0 14px #374151',
        'subtle': '0 2px 8px rgba(40, 44, 63, 0.08)',
        'sheet': '0 -8px 24px rgba(0, 0, 0, 0.12)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};
