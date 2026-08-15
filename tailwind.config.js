/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#211a17',
        surface: '#2e2420',
        'accent-pink': '#e28c6d',
        'accent-green': '#8fa876',
        'text-light': '#f7f1ea',
        'text-muted': '#b5a89c',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(226, 140, 109, 0.15)',
        'glow-green': '0 0 20px rgba(143, 168, 118, 0.25)',
        card: '0 8px 32px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}