/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C8A2C8',
          light: '#d9bfd9',
          dark: '#b891b8',
        },
        secondary: {
          DEFAULT: '#111111',
          light: '#333333',
        },
        background: {
          DEFAULT: '#ffffff',
          light: '#f5f3ff',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      borderRadius: {
        'xl': '1rem',
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(200, 162, 200, 0.1), 0 2px 4px -1px rgba(200, 162, 200, 0.06)',
        'medium': '0 10px 15px -3px rgba(200, 162, 200, 0.1), 0 4px 6px -2px rgba(200, 162, 200, 0.05)',
        'large': '0 20px 25px -5px rgba(200, 162, 200, 0.1), 0 10px 10px -5px rgba(200, 162, 200, 0.04)',
      },
    },
  },
  plugins: [],
}
