/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'phantom': {
          'dark': '#0a0e1a',
          'darker': '#050810',
          'accent': '#00f0ff',
          'accent-dim': '#0088aa',
          'danger': '#ff3366',
        }
      },
      fontFamily: {
        'mono': ['Courier New', 'monospace'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}