/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",           // 👈 must include index.html
    "./src/**/*.{js,ts,jsx,tsx}", // 👈 must include all src files
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
