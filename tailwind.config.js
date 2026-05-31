/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void:           '#050505',
        carbon:         '#0B0B0B',
        /* clean sand-gold — brighter and more noble than #C89B3C */
        accent:         '#D4A843',
        'accent-bright':'#E2BC5A',
        'accent-dim':   '#A8843A',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
