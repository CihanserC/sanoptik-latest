/** @type {import('tailwindcss').Config} */
// "Kılıf ve Bez": the glasses case (green shell, sage lining) and the microfibre cloth.
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      screens: {
        xs: '320px',
      },
      colors: {
        shell: {
          DEFAULT: '#0F3B2C',
          deep: '#0A2A1F',
          raised: '#164A38',
        },
        leaf: '#1E6B4A',
        lining: {
          DEFAULT: '#E4ECE2',
          soft: '#F2F5EF',
          deep: '#D3DED1',
        },
        cloth: {
          DEFAULT: '#CBD6CE',
          ink: '#2A4438',
        },
        ink: {
          DEFAULT: '#13241C',
          soft: '#3B4F45',
        },
        foil: '#E9EFE6',
        brass: {
          DEFAULT: '#B88A3E',
          light: '#D9B56E',
          dark: '#8A6528',
        },
      },
      fontFamily: {
        stamp: ['Archivo', 'Arial', 'sans-serif'],
        sans: ['"Atkinson Hyperlegible Next"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: {
        case: '84rem',
      },
    },
  },
  plugins: [],
};
