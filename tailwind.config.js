/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.html', './src/**/*.js', './build.js'],
  theme: {
    extend: {
      colors: {
        nacht: { DEFAULT: '#1c1640', 900: '#130f2e', 800: '#1c1640', 700: '#2a2160' },
        violett: { DEFAULT: '#6b3fa0', 50: '#f7f3fb', 100: '#efe6f7', 200: '#dccbee', 300: '#c3a6e0', 500: '#8a5cc2', 600: '#6b3fa0', 700: '#553183' },
        magenta: { DEFAULT: '#c24fb6', 300: '#e7a6dd', 500: '#c24fb6' },
        perl: '#fbf9fd',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        aurora: "url('../img/aurora.svg')",
      },
    },
  },
  plugins: [],
};
