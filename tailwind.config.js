/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0B1F3A',
          800: '#11294D',
          700: '#183866',
        },
        teal: {
          50: '#F0FDFA',
          100: '#CCFBF1',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
        },
        emerald: {
          500: '#10B981',
          600: '#059669',
        },
        mint: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
        },
        aqi: {
          good: '#22C55E',         // 0-50
          satisfactory: '#84CC16', // 51-100
          moderate: '#EAB308',     // 101-200
          poor: '#F97316',         // 201-300
          veryPoor: '#EF4444',     // 301-400
          severe: '#7F1D1D',       // 401-500
        }
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(13, 148, 136, 0.08)',
        'glass-hover': '0 12px 40px 0 rgba(13, 148, 136, 0.16)',
        'glow-teal': '0 0 25px -5px rgba(13, 148, 136, 0.3)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
