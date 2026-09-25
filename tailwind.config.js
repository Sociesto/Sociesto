/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: '#f2ebe0',
        peach: '#fbe9d3',
        sand: '#faf1e2',
        blush: '#fbe4d5',
        amber: '#f1b54d',
        coral: '#e06543',
        brand: '#e85427',
        brandDark: '#b9431f',
        ink: '#1c1c1c',
        light: '#faf5ee',
      },
      fontFamily: {
        georgia: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        cooper: ['"Cooper Black"', '"Bevan"', 'Georgia', 'serif'],
        body: ['Poppins', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
