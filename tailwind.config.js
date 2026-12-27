/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Taken from the KTC logo: its blue, a deep shade of it, and the pale sky behind a house.
        brand: { DEFAULT: '#1B36A8', dark: '#142A85' },
        ink: { DEFAULT: '#0C1740', soft: '#46507A' },
        sky: { DEFAULT: '#E3EBF8', deep: '#C4D3EE' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
