/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './public/**/*.html',
  ],
  theme: {
    extend: {
      fontFamily: {
        harmoniaSans: ['Harmonia Sans', 'sans-serif'],
      },
    },
  },
  plugins: [
    // ...
    require('@tailwindcss/aspect-ratio', '@tailwindcss/forms'),
  ],
};
