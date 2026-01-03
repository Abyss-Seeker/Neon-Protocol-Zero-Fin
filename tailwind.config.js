/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
      "./App.tsx",
      "./*.{js,ts,jsx,tsx}",
      "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        fontFamily: {
          sans: ['Rajdhani', 'sans-serif'],
          mono: ['"JetBrains Mono"', 'monospace'],
        },
        colors: {
          neon: {
            cyan: '#00f3ff',
            magenta: '#ff00ff',
            green: '#00ff41',
            dark: '#050505',
          },
        }
      },
    },
    plugins: [],
  }