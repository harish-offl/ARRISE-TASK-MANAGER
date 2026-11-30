/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['class', '[class~="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: '#F9F9F9',
        card: '#FFFFFF',
        dark1: '#171717',
        dark2: '#29232D',
        border: '#EAEAEA',
        muted: '#777777',
        peach: '#FBCE91',
        lavender: '#DCABEC',
        'peach-bg': '#FCEBD7',
        'lavender-bg': '#F1E5F7',
        success: '#2E8B57',
        warning: '#D89B2B',
        danger: '#D9534F',
        info: '#4D7CFE',
      },
    },
  },
  plugins: [],
}
