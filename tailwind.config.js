module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'gato-blue': '#0E0C31', // from figma top bar rgb ~ (14,12,49)
        'gato-teal': '#0EA5A4'
      },
      fontFamily: {
        vazir: ['Vazirmatn', 'IRANYekan', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
