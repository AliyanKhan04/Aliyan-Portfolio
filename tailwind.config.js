/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          purple: '#9333ea',
          blue: '#3b82f6',
          pink: '#ec4899',
          cyan: '#06b6d4'
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'matrix': 'matrix 20s linear infinite',
        'hologram': 'hologram 3s ease-in-out infinite',
        'particle': 'particle 4s linear infinite',
        'cyber-glitch': 'cyberGlitch 0.5s infinite',
        'neon-flicker': 'neonFlicker 1.5s infinite alternate',
        'orbit': 'orbit 10s linear infinite',
        'morph': 'morph 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(2deg)' },
          '66%': { transform: 'translateY(-10px) rotate(-2deg)' },
        },
        glow: {
          '0%': { 
            boxShadow: '0 0 5px #9333ea, 0 0 10px #9333ea, 0 0 15px #9333ea, 0 0 20px #9333ea',
            filter: 'brightness(1)'
          },
          '100%': { 
            boxShadow: '0 0 10px #3b82f6, 0 0 20px #3b82f6, 0 0 30px #3b82f6, 0 0 40px #3b82f6',
            filter: 'brightness(1.2)'
          },
        },
        matrix: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        hologram: {
          '0%, 100%': { opacity: 0.3, transform: 'scale(1) skew(0deg)' },
          '50%': { opacity: 0.7, transform: 'scale(1.02) skew(2deg)' },
        },
        particle: {
          '0%': { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 1 },
          '100%': { transform: 'translateY(-100vh) translateX(100px) rotate(360deg)', opacity: 0 },
        },
        cyberGlitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        neonFlicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(100px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(100px) rotate(-360deg)' },
        },
        morph: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
        }
      }
    },
  },
  plugins: [],
}