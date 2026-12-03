/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F6F1E7',
        navy: {
          DEFAULT: '#1E3A5F',
          soft: '#3D5A80',
          deep: '#2D4E78',
          mist: '#DCE4EE',
          haze: '#B9C8DA',
        },
        coral: {
          DEFAULT: '#E76F51',
          dark: '#B8492E',
          ink: '#3A1408',
        },
        butter: {
          DEFAULT: '#F4D35E',
          ink: '#4A3A00',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        hand: ['var(--font-hand)', 'cursive'],
      },
    },
  },
  plugins: [],
}