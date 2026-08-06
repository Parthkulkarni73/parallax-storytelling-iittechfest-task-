/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['Cinzel', 'Cinzel Decorative', 'serif'],
        outfit: ['Outfit', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      colors: {
        ancient: {
          gold: '#E5C158',
          amber: '#F59E0B',
          bronze: '#B45309',
          lightGold: '#FDE68A',
        },
        abyss: {
          950: '#05070B',
          900: '#0B0F19',
          800: '#111827',
          700: '#1F2937',
        },
        crystal: {
          teal: '#2DD4BF',
          cyan: '#06B6D4',
          glow: '#67E8F9',
          purple: '#C084FC',
        },
        energy: {
          violet: '#8B5CF6',
          fuchsia: '#D946EF',
          blue: '#3B82F6',
        }
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-reverse': 'float-reverse 7s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spin-reverse 25s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(15px) rotate(-2deg)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(45,212,191,0.4))' },
          '50%': { opacity: '0.9', filter: 'drop-shadow(0 0 35px rgba(45,212,191,0.9))' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
