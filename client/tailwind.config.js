/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        travel: {
          blue: '#1e40af',
          light: '#3b82f6',
          green: '#10b981',
          mint: '#d1fae5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        float: 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'travel-gradient': 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #10b981 100%)',
        'hero-gradient': 'linear-gradient(135deg, #eff6ff 0%, #d1fae5 50%, #ffffff 100%)',
      },
    },
  },
  plugins: [],
};
