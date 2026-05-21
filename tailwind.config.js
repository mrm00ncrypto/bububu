/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neonPurple: '#b44fff',
        neonCyan: '#00f5ff',
        darkBg: '#0a0a0a',
      },
      fontFamily: {
        anime: ['Orbitron', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 20px #b44fff, 0 0 40px #b44fff33',
        neonCyan: '0 0 20px #00f5ff, 0 0 40px #00f5ff33',
      },
    },
  },
  plugins: [],
}
