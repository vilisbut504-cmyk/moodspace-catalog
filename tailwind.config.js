/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark:  '#1A1A18',
        dark2: '#141412',
        cream: '#F5F0E8',
        gold:  '#C4A46B',
        grey:  '#6B6B65',
        line:  '#E0DBD0',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body:    ['var(--font-jost)', 'sans-serif'],
      },
      fontSize: {
        'label': ['9px', { letterSpacing: '4px' }],
      },
    },
  },
  plugins: [],
}
