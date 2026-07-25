/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1E3D2F',
          deep: '#12261C',
        },
        gold: {
          DEFAULT: '#C9A24B',
          soft: 'rgba(30, 61, 47, 0.10)',
        },
        paper: '#F1F4F0',
        sage: '#5E6E62',
        line: '#DCE3DA',
        cream: '#F0EDE2',
      },
      fontFamily: {
        fraunces: ['FrauncesSoftRegular', 'serif'],
        'fraunces-black': ['FrauncesBlack', 'serif'],
        'fraunces-thin': ['FrauncesThin', 'serif'],
        'fraunces-bold': ['FrauncesSoftBold', 'serif'],
        'fraunces-light': ['FrauncesSoftLight', 'serif'],
        'fraunces-regular': ['FrauncesSoftRegular', 'serif'],
        'fraunces-semibold': ['FrauncesSoftSemiBold', 'serif'],
        'fraunces-soft-bold': ['FrauncesSoftBold', 'serif'],
        'fraunces-soft-light': ['FrauncesSoftLight', 'serif'],
        'fraunces-soft-regular': ['FrauncesSoftRegular', 'serif'],
        'fraunces-soft-semibold': ['FrauncesSoftSemiBold', 'serif'],
      },
    },
  },
  plugins: [],
};
