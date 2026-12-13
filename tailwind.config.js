/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fredoka', 'Space Grotesk', 'sans-serif'],
        sans: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        ink: '4px 4px 0px #18181B',
        'ink-sm': '2px 2px 0px #18181B',
        'ink-lg': '6px 6px 0px #18181B',
      },
    },
  },
  plugins: [],
}
